import nodemailer, { type Transporter } from "nodemailer";
import type { ContactFormValues } from "@/lib/contact-validation";

const BUSINESS_NAME = "Prime Pro Builder";
const PUBLIC_ADMIN_EMAIL = "primeprobuilder@gmail.com";
const PUBLIC_PHONE_DISPLAY = "+91 98408 68380";
const PUBLIC_PHONE_HREF = "tel:+919840868380";
const PUBLIC_ADDRESS_LINE_1 = "45/13, Korukkupet, Washermanpet,";
const PUBLIC_ADDRESS_LINE_2 = "Chennai, Tamil Nadu – 600021.";
const WEBSITE_URL = "https://www.primeprobuilder.com";

const PLACEHOLDER_PASSWORDS = new Set([
  "YOUR_GMAIL_APP_PASSWORD",
  "your_google_app_password",
  "your-16-character-gmail-app-password",
]);

const BASIC_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface MailerConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  adminEmail: string;
}

export interface EmailContext extends ContactFormValues {
  submittedAt: string;
}

function formatSmtpDiagnostic(error: unknown): string {
  if (!error || typeof error !== "object") {
    return "Unknown mail transport error";
  }
  const err = error as {
    code?: unknown;
    responseCode?: unknown;
    command?: unknown;
    message?: unknown;
  };
  const parts: string[] = [];
  if (typeof err.code === "string") parts.push(`code=${err.code}`);
  if (typeof err.responseCode === "number")
    parts.push(`responseCode=${err.responseCode}`);
  if (typeof err.command === "string") parts.push(`command=${err.command}`);
  if (typeof err.message === "string") parts.push(`message=${err.message}`);
  return parts.join(" | ") || "Unknown mail transport error";
}

function getMailerConfig(): MailerConfig {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const rawPort = process.env.SMTP_PORT?.trim();
  const port = rawPort ? Number(rawPort) : 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : port === 465;
  const user = process.env.SMTP_USER?.trim() || "";
  const rawPass =
    process.env.SMTP_PASS?.trim() ||
    process.env.SMTP_APP_PASSWORD?.trim() ||
    "";
  const isGmail = host.toLowerCase().includes("gmail.com");
  const pass = isGmail ? rawPass.replace(/\s+/g, "") : rawPass;
  const adminEmail =
    process.env.ADMIN_EMAIL?.trim() || user || PUBLIC_ADMIN_EMAIL;

  if (!user || !BASIC_EMAIL_REGEX.test(user)) {
    throw new Error(
      "Missing or invalid SMTP_USER environment variable for email delivery."
    );
  }

  if (!rawPass || PLACEHOLDER_PASSWORDS.has(rawPass)) {
    throw new Error(
      "SMTP_PASS environment variable is missing or still set to a placeholder value."
    );
  }

  if (isGmail && pass.length !== 16) {
    console.warn(
      `[ContactMailer] SMTP_PASS for Gmail has ${pass.length} characters; Google App Passwords are 16 characters.`
    );
  }

  if (!Number.isFinite(port) || port <= 0 || port > 65535) {
    throw new Error("Invalid SMTP_PORT environment variable configuration.");
  }

  if (!BASIC_EMAIL_REGEX.test(adminEmail)) {
    throw new Error("Invalid ADMIN_EMAIL environment variable configuration.");
  }

  return { host, port, secure, user, pass, adminEmail };
}

function createTransporter(config: MailerConfig): Transporter {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderField(value: string): string {
  return value.replace(/[\r\n"<>]+/g, " ").trim();
}

function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned || "+919840868380"}`;
}

export function buildAdminNotificationEmail(data: EmailContext): {
  subject: string;
  html: string;
  text: string;
} {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safePhoneHref = escapeHtml(formatTelHref(data.phone));
  const safeService = escapeHtml(data.service);
  const locationText = data.location || "Not provided";
  const subjectText = data.subject || "Not provided";
  const safeLocation = escapeHtml(locationText);
  const safeSubjectField = escapeHtml(subjectText);
  const safeDate = escapeHtml(data.submittedAt);
  const safeMessageHtml = escapeHtml(data.message).replace(/\n/g, "<br />");

  const emailSubject = "New Customer Enquiry – Prime Pro Builder";
  const replySubject = encodeURIComponent(
    data.subject
      ? `Re: ${data.subject} – ${BUSINESS_NAME}`
      : `Re: ${data.service} Enquiry – ${BUSINESS_NAME}`
  );

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${emailSubject}</title>
</head>
<body style="margin:0;padding:0;background-color:#F7F8FA;font-family:Arial,Helvetica,sans-serif;color:#172033;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F7F8FA;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
          <!-- Brand Header -->
          <tr>
            <td style="background-color:#153B70;padding:24px 28px;border-bottom:4px solid #E97824;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#BFD9F5;">
                PRIME <span style="color:#E97824;">PRO</span> BUILDER
              </p>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">
                New Customer Enquiry
              </h1>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:24px 28px 8px;">
              <p style="margin:0;font-size:14px;line-height:1.65;color:#64748B;">
                A new customer enquiry has been received through the website. Review the submitted details below or reply directly to respond quickly.
              </p>
            </td>
          </tr>

          <!-- Customer Details Table -->
          <tr>
            <td style="padding:16px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #E2E8F0;border-radius:8px;border-collapse:collapse;">
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;width:36%;">
                    Customer Name
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#172033;">
                    ${safeName}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Customer Email
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#2185C5;">
                    <a href="mailto:${safeEmail}" style="color:#2185C5;text-decoration:none;font-weight:600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Customer Phone
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#172033;">
                    <a href="${safePhoneHref}" style="color:#153B70;text-decoration:none;font-weight:600;">${safePhone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Selected Service
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#92236F;">
                    ${safeService}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Project Location
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#172033;">
                    ${safeLocation}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Subject
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#172033;">
                    ${safeSubjectField}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Submitted On
                  </td>
                  <td style="padding:12px 14px;font-size:13px;color:#64748B;">
                    ${safeDate}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Highlighted Message -->
          <tr>
            <td style="padding:4px 28px 24px;">
              <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#153B70;">
                Customer Message
              </p>
              <div style="background-color:#F7F8FA;border:1px solid #E2E8F0;border-left:4px solid #E97824;border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.65;color:#172033;">
                ${safeMessageHtml}
              </div>
            </td>
          </tr>

          <!-- Quick Actions -->
          <tr>
            <td style="padding:0 28px 28px;">
              <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;background-color:#E97824;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px;margin-right:10px;">
                Reply to ${safeName}
              </a>
              <a href="${safePhoneHref}" style="display:inline-block;background-color:#153B70;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;padding:12px 20px;border-radius:8px;">
                Call Customer
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F7F8FA;border-top:1px solid #E2E8F0;padding:16px 28px;font-size:12px;color:#64748B;">
              Sent automatically from the ${BUSINESS_NAME} website Send an Enquiry form.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "NEW CUSTOMER ENQUIRY – PRIME PRO BUILDER",
    "----------------------------------------",
    "A new customer enquiry has been received through the website.",
    "",
    `Customer Name: ${data.name}`,
    `Customer Email: ${data.email}`,
    `Customer Phone Number: ${data.phone}`,
    `Selected Service: ${data.service}`,
    `Project Location: ${locationText}`,
    `Subject: ${subjectText}`,
    `Submission Date and Time: ${data.submittedAt}`,
    "",
    "Customer Message:",
    data.message,
  ].join("\n");

  return { subject: emailSubject, html, text };
}

export function buildCustomerConfirmationEmail(data: EmailContext): {
  subject: string;
  html: string;
  text: string;
} {
  const safeName = escapeHtml(data.name);
  const safePhoneDisplay = escapeHtml(PUBLIC_PHONE_DISPLAY);
  const safeBusinessEmail = escapeHtml(PUBLIC_ADMIN_EMAIL);

  const subject = "Thank You for Contacting Prime Pro Builder!";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#F7F8FA;font-family:Arial,Helvetica,sans-serif;color:#172033;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F7F8FA;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
          <!-- Brand Header -->
          <tr>
            <td style="background-color:#153B70;padding:26px 28px;border-bottom:4px solid #E97824;">
              <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#FFFFFF;">
                PRIME <span style="color:#E97824;">PRO</span> BUILDER
              </p>
              <h1 style="margin:8px 0 0;font-size:21px;line-height:1.35;font-weight:700;color:#FFFFFF;">
                Thank You for Contacting Us
              </h1>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:28px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#172033;font-weight:600;">
                Dear ${safeName},
              </p>
              <p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#172033;">
                Thank you for contacting <strong>${BUSINESS_NAME}</strong>.
              </p>
              <p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#172033;">
                We have successfully received your enquiry. We appreciate your interest in our construction and architectural services.
              </p>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#64748B;">
                Our team has received your details and will review your enquiry. We will get in touch with you shortly to discuss your requirements.
              </p>

              <!-- Business Contact Card -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F7F8FA;border:1px solid #E2E8F0;border-left:4px solid #2185C5;border-radius:8px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#153B70;">
                      For immediate assistance, you can contact us:
                    </p>
                    <p style="margin:0 0 6px;font-size:14px;color:#172033;">
                      <strong>Phone:</strong>
                      <a href="${PUBLIC_PHONE_HREF}" style="color:#153B70;text-decoration:none;font-weight:600;">${safePhoneDisplay}</a>
                    </p>
                    <p style="margin:0 0 6px;font-size:14px;color:#172033;">
                      <strong>Email:</strong>
                      <a href="mailto:${safeBusinessEmail}" style="color:#2185C5;text-decoration:none;font-weight:600;">${safeBusinessEmail}</a>
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.55;color:#172033;">
                      <strong>Address:</strong><br />
                      ${escapeHtml(PUBLIC_ADDRESS_LINE_1)}<br />
                      ${escapeHtml(PUBLIC_ADDRESS_LINE_2)}
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:22px 0 14px;font-size:14px;line-height:1.65;color:#172033;">
                Thank you for considering ${BUSINESS_NAME}.
              </p>

              <p style="margin:0 0 4px;font-size:14px;line-height:1.6;color:#172033;">
                Best Regards,
              </p>
              <p style="margin:0;font-size:14px;font-weight:700;color:#153B70;">
                ${BUSINESS_NAME} Team
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F7F8FA;border-top:1px solid #E2E8F0;padding:16px 28px;font-size:12px;color:#64748B;">
              <a href="${WEBSITE_URL}" style="color:#153B70;text-decoration:none;font-weight:600;">${BUSINESS_NAME}</a> &bull; Residential &amp; Commercial Construction &bull; Chennai, Tamil Nadu
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `Dear ${data.name},`,
    "",
    "Thank you for contacting Prime Pro Builder.",
    "",
    "We have successfully received your enquiry. We appreciate your interest in our construction and architectural services.",
    "",
    "Our team has received your details and will review your enquiry. We will get in touch with you shortly to discuss your requirements.",
    "",
    "For immediate assistance, you can contact us:",
    "",
    `Phone: ${PUBLIC_PHONE_DISPLAY}`,
    `Email: ${PUBLIC_ADMIN_EMAIL}`,
    "Address:",
    PUBLIC_ADDRESS_LINE_1,
    PUBLIC_ADDRESS_LINE_2,
    "",
    "Thank you for considering Prime Pro Builder.",
    "",
    "Best Regards,",
    "Prime Pro Builder Team",
  ].join("\n");

  return { subject, html, text };
}

export interface SendContactEmailsResult {
  adminSent: boolean;
  customerSent: boolean;
}

export async function sendContactEmails(
  values: ContactFormValues
): Promise<SendContactEmailsResult> {
  const config = getMailerConfig();
  const transporter = createTransporter(config);

  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const context: EmailContext = {
    ...values,
    submittedAt: `${submittedAt} IST`,
  };

  try {
    // Email 1: Admin Notification (required)
    const adminEmail = buildAdminNotificationEmail(context);
    const safeSenderName =
      sanitizeHeaderField(values.name) || "Website Visitor";

    try {
      await transporter.sendMail({
        from: `"${BUSINESS_NAME} Website" <${config.user}>`,
        to: config.adminEmail,
        replyTo: `"${safeSenderName}" <${values.email}>`,
        subject: adminEmail.subject,
        html: adminEmail.html,
        text: adminEmail.text,
      });
    } catch (adminError) {
      console.error(
        `[ContactMailer] Admin notification email failed (${formatSmtpDiagnostic(adminError)})`
      );
      throw adminError;
    }

    // Email 2: Customer Confirmation (independent delivery)
    const customerEmail = buildCustomerConfirmationEmail(context);
    try {
      await transporter.sendMail({
        from: `"${BUSINESS_NAME}" <${config.user}>`,
        to: values.email,
        replyTo: config.adminEmail,
        subject: customerEmail.subject,
        html: customerEmail.html,
        text: customerEmail.text,
      });

      return { adminSent: true, customerSent: true };
    } catch (customerError) {
      console.error(
        `[ContactMailer] Admin email delivered, customer confirmation failed (${formatSmtpDiagnostic(customerError)})`
      );
      return { adminSent: true, customerSent: false };
    }
  } finally {
    transporter.close();
  }
}
