
import { NextResponse, type NextRequest } from "next/server";
import {
  sanitizeContactPayload,
  validateContactFields,
  type ContactSubmissionPayload,
} from "@/lib/contact-validation";
import { sendContactEmails } from "@/lib/mailer";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000; // 60 seconds
const MIN_FORM_FILL_MS = 1500; // 1.5 seconds

type RateLimitEntry = {
  count: number;
  expiresAt: number;
};

const ipRateMap = new Map<string, RateLimitEntry>();
const recentSubmissionMap = new Map<string, number>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");

  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

export async function POST(request: NextRequest) {
  try {
    // 1. Parse request body
    let rawBody: Partial<ContactSubmissionPayload>;

    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        {
          ok: false,
          status: "invalid_request",
          message: "Invalid request data. Please try again.",
        },
        { status: 400 }
      );
    }

    if (
      !rawBody ||
      typeof rawBody !== "object" ||
      Array.isArray(rawBody)
    ) {
      return NextResponse.json(
        {
          ok: false,
          status: "invalid_request",
          message: "Invalid request data. Please try again.",
        },
        { status: 400 }
      );
    }

    const now = Date.now();

    // 2. Honeypot bot protection
    if (
      typeof rawBody.companyWebsite === "string" &&
      rawBody.companyWebsite.trim() !== ""
    ) {
      return NextResponse.json({
        ok: true,
        status: "sent",
        message: "Thank you for contacting Prime Pro Builder.",
      });
    }

    // 3. Minimum form completion time
    const formStartedAt = Number(rawBody.formStartedAt);

    if (
      Number.isFinite(formStartedAt) &&
      formStartedAt > 0 &&
      now >= formStartedAt &&
      now - formStartedAt < MIN_FORM_FILL_MS
    ) {
      return NextResponse.json(
        {
          ok: false,
          status: "invalid_request",
          message: "Please take a moment to complete the form.",
        },
        { status: 400 }
      );
    }

    // 4. IP-based rate limiting
    const clientIp = getClientIp(request);
    const rateLimitEntry = ipRateMap.get(clientIp);

    if (!rateLimitEntry || now > rateLimitEntry.expiresAt) {
      ipRateMap.set(clientIp, {
        count: 1,
        expiresAt: now + RATE_LIMIT_WINDOW_MS,
      });
    } else if (rateLimitEntry.count >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          ok: false,
          status: "rate_limited",
          message:
            "Too many enquiries. Please try again later or call +91 98408 68380.",
        },
        { status: 429 }
      );
    } else {
      rateLimitEntry.count += 1;
      ipRateMap.set(clientIp, rateLimitEntry);
    }

    // 5. Sanitize submitted data
    const sanitized = sanitizeContactPayload(rawBody);

    // 6. Validate submitted data
    const { valid, errors } = validateContactFields(sanitized);

    if (!valid) {
      return NextResponse.json(
        {
          ok: false,
          status: "validation_error",
          message: "Please correct the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    // 7. Duplicate submission protection
    const fingerprint = [
      sanitized.email.toLowerCase(),
      sanitized.service.toLowerCase(),
      sanitized.location.toLowerCase(),
      sanitized.subject.toLowerCase(),
      sanitized.message.toLowerCase(),
    ].join("|");

    const previousSubmission = recentSubmissionMap.get(fingerprint);

    if (previousSubmission && now < previousSubmission) {
      return NextResponse.json(
        {
          ok: false,
          status: "duplicate",
          message:
            "This enquiry was recently submitted. Please wait before submitting it again.",
        },
        { status: 429 }
      );
    }

    // 8. Send admin notification and customer confirmation emails
    const emailResult = await sendContactEmails(sanitized);

    // 9. Record delivered submissions to prevent duplicate submits for 60 seconds
    if (emailResult.adminSent) {
      recentSubmissionMap.set(
        fingerprint,
        now + DUPLICATE_WINDOW_MS
      );
    }

    // 10. Both emails sent successfully
    if (emailResult.adminSent && emailResult.customerSent) {
      return NextResponse.json(
        {
          ok: true,
          status: "sent",
          message:
            "Thank you for contacting Prime Pro Builder! Your enquiry has been received and a confirmation email has been sent to your inbox.",
        },
        { status: 200 }
      );
    }

    // 11. Admin email sent, customer confirmation failed
    if (emailResult.adminSent && !emailResult.customerSent) {
      return NextResponse.json(
        {
          ok: true,
          status: "partial",
          message:
            "Your enquiry was delivered to Prime Pro Builder, but we could not send the confirmation email to your inbox right now. For immediate assistance, please call +91 98408 68380.",
        },
        { status: 207 }
      );
    }

    throw new Error("Email delivery did not complete successfully.");

  } catch (error: unknown) {
    // 12. Detailed server-side error logging
    const err = error as {
      name?: string;
      message?: string;
      code?: string;
      responseCode?: number;
      command?: string;
    };

    console.error("[API /api/contact] Email delivery failed:", {
      name: err?.name ?? "UnknownError",
      message: err?.message ?? "Unknown error occurred",
      code: err?.code ?? null,
      responseCode: err?.responseCode ?? null,
      command: err?.command ?? null,
    });

    return NextResponse.json(
      {
        ok: false,
        status: "failed",
        message:
          "We could not send your enquiry right now due to a temporary email issue. Please try again shortly or reach us directly at primeprobuilder@gmail.com or +91 98408 68380.",
      },
      { status: 500 }
    );
  }
}
