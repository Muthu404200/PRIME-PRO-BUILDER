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
const MIN_FORM_FILL_MS = 1500;

interface RateEntry {
  count: number;
  resetAt: number;
}

const ipRateMap = new Map<string, RateEntry>();
const recentSubmissionMap = new Map<string, number>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec?: number } {
  // Opportunistic cleanup to keep map bounded
  if (ipRateMap.size > 500) {
    for (const [key, entry] of ipRateMap.entries()) {
      if (now >= entry.resetAt) ipRateMap.delete(key);
    }
  }

  const existing = ipRateMap.get(ip);
  if (!existing || now >= existing.resetAt) {
    ipRateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true };
}

function isDuplicateSubmission(
  email: string,
  subject: string,
  message: string,
  now: number
): boolean {
  if (recentSubmissionMap.size > 500) {
    for (const [key, expiry] of recentSubmissionMap.entries()) {
      if (now >= expiry) recentSubmissionMap.delete(key);
    }
  }

  const fingerprint = `${email}|${subject.toLowerCase()}|${message.toLowerCase()}`;
  const expiry = recentSubmissionMap.get(fingerprint);
  if (expiry && now < expiry) {
    return true;
  }
  recentSubmissionMap.set(fingerprint, now + DUPLICATE_WINDOW_MS);
  return false;
}

export async function POST(request: NextRequest) {
  let rawBody: Partial<ContactSubmissionPayload>;

  try {
    rawBody = (await request.json()) as Partial<ContactSubmissionPayload>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: "failed",
        message: "Invalid request payload. Please submit valid JSON data.",
      },
      { status: 400 }
    );
  }

  // Honeypot spam trap: silently succeed without sending emails
  if (
    typeof rawBody.companyWebsite === "string" &&
    rawBody.companyWebsite.trim().length > 0
  ) {
    return NextResponse.json(
      {
        ok: true,
        status: "sent",
        message: "Thank you for contacting Prime Pro Builder.",
      },
      { status: 200 }
    );
  }

  const now = Date.now();

  // Automated bot speed trap
  if (
    typeof rawBody.formStartedAt === "number" &&
    Number.isFinite(rawBody.formStartedAt) &&
    now - rawBody.formStartedAt < MIN_FORM_FILL_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        status: "failed",
        message: "Submission rejected. Please review your details and try again.",
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp, now);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        ok: false,
        status: "failed",
        message:
          "Too many enquiries sent from this connection. Please wait a few minutes or call 9003020816.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateCheck.retryAfterSec ?? 60),
        },
      }
    );
  }

  const sanitized = sanitizeContactPayload(rawBody);
  const { valid, errors } = validateContactFields(sanitized);

  if (!valid) {
    return NextResponse.json(
      {
        ok: false,
        status: "validation_error",
        message: "Please check the highlighted form fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  if (
    isDuplicateSubmission(
      sanitized.email,
      sanitized.subject,
      sanitized.message,
      now
    )
  ) {
    return NextResponse.json(
      {
        ok: false,
        status: "duplicate",
        message:
          "Your enquiry was just submitted. Please wait a moment before sending another message.",
      },
      { status: 429 }
    );
  }

  try {
    const delivery = await sendContactEmails(sanitized);

    if (delivery.adminSent && delivery.customerSent) {
      return NextResponse.json(
        {
          ok: true,
          status: "sent",
          message:
            "Thank you for contacting Prime Pro Builder. Your enquiry has been received and a confirmation email has been sent to your inbox.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        status: "partial",
        message:
          "Your enquiry was received by our team, though we could not send a confirmation email to your address right now.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "[API /api/contact] Failed to deliver admin enquiry email:",
      error instanceof Error ? error.message : "Unknown mail error"
    );

    return NextResponse.json(
      {
        ok: false,
        status: "failed",
        message:
          "We could not send your enquiry right now due to a temporary email issue. Please try again or reach us directly at primeprobuilder@gmail.com or 9003020816.",
      },
      { status: 500 }
    );
  }
}
