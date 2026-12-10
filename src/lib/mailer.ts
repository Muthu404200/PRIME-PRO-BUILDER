import nodemailer, { type Transporter } from "nodemailer";
import type { ContactFormValues } from "@/lib/contact-validation";

const BUSINESS_NAME = "Prime Pro Builder";
const PUBLIC_ADMIN_EMAIL = "primeprobuilder@gmail.com";
const PUBLIC_PHONE = "9003020816";
const WEBSITE_URL = "https://www.primeprobuilder.com";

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

function getMailerConfig(): MailerConfig {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : port === 465;
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const adminEmail = process.env.ADMIN_EMAIL?.trim() || user || PUBLIC_ADMIN_EMAIL;

  if (!user || !pass || pass === "YOUR_GMAIL_APP_PASSWORD") {
    throw new Error(
      "SMTP email credentials are not configured in environment variables."
    );
  }

  if (!Number.isFinite(port) || port <= 0) {
    throw new Error("Invalid SMTP_PORT configuration.");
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

export function buildAdminNotificationEmail(data: EmailContext): {
  subject: string;
  html: string;
  text: string;
} {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeSubject = escapeHtml(data.subject);
  const safeDate = escapeHtml(data.submittedAt);
  const safeMessageHtml = escapeHtml(data.message).replace(/\n/g, "<br />");

  const subject = "New Website Enquiry – Prime Pro Builder";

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
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
          <!-- Brand Header -->
          <tr>
            <td style="background-color:#153B70;padding:24px 28px;border-bottom:4px solid #E97824;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#BFD9F5;">
                PRIME PRO BUILDER
              </p>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">
                New Customer Enquiry
              </h1>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:24px 28px 8px;">
              <p style="margin:0;font-size:14px;line-height:1.6;color:#64748B;">
                A visitor has submitted an enquiry through the <strong style="color:#172033;">${BUSINESS_NAME}</strong> website. Use the details below or reply directly to this email to respond to the customer.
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
                    Email Address
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#2185C5;">
                    <a href="mailto:${safeEmail}" style="color:#2185C5;text-decoration:none;font-weight:600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Phone Number
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#172033;">
                    <a href="tel:${safePhone}" style="color:#172033;text-decoration:none;font-weight:600;">${safePhone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background-color:#F7F8FA;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#153B70;">
                    Service / Subject
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#92236F;">
                    ${safeSubject}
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

          <!-- Reply CTA -->
          <tr>
            <td style="padding:0 28px 28px;">
              <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(data.subject)}" style="display:inline-block;background-color:#E97824;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px;">
                Reply to ${safeName}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F7F8FA;border-top:1px solid #E2E8F0;padding:16px 28px;font-size:12px;color:#64748B;">
              Sent automatically from the ${BUSINESS_NAME} website contact form.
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
    `Customer Name: ${data.name}`,
    `Email Address: ${data.email}`,
    `Phone Number: ${data.phone}`,
    `Service / Subject: ${data.subject}`,
    `Submitted On: ${data.submittedAt}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  return { subject, html, text };
}

export function buildCustomerConfirmationEmail(data: EmailContext): {
  subject: string;
  html: string;
  text: string;
} {
  const safeName = escapeHtml(data.name);
  const safeSubject = escapeHtml(data.subject);
  const safePhone = escapeHtml(PUBLIC_PHONE);
  const safeBusinessEmail = escapeHtml(PUBLIC_ADMIN_EMAIL);

  const subject = "Thank You for Contacting Prime Pro Builder";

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
                Thank You for Reaching Out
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
                Thank you for contacting <strong>${BUSINESS_NAME}</strong>. We confirm that your enquiry regarding <strong>${safeSubject}</strong> has been received successfully.
              </p>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#64748B;">
                Our team is reviewing your message and will get back to you as soon as possible. If your project requires immediate assistance, you can also reach us directly using the contact details below.
              </p>

              <!-- Business Contact Card -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F7F8FA;border:1px solid #E2E8F0;border-left:4px solid #2185C5;border-radius:8px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#153B70;">
                      Direct Contact Information
                    </p>
                    <p style="margin:0 0 4px;font-size:14px;color:#172033;">
                      <strong>Email:</strong>
                      <a href="mailto:${safeBusinessEmail}" style="color:#2185C5;text-decoration:none;">${safeBusinessEmail}</a>
                    </p>
                    <p style="margin:0;font-size:14px;color:#172033;">
                      <strong>Phone:</strong>
                      <a href="tel:${safePhone}" style="color:#153B70;text-decoration:none;">${safePhone}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:24px 0 4px;font-size:14px;line-height:1.6;color:#172033;">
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
              <a href="${WEBSITE_URL}" style="color:#153B70;text-decoration:none;font-weight:600;">${BUSINESS_NAME}</a> &bull; Building &amp; Construction Services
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
    `Thank you for contacting ${BUSINESS_NAME}. We confirm that your enquiry regarding "${data.subject}" has been received successfully.`,
    "",
    "Our team will review your enquiry and get back to you as soon as possible.",
    "",
    "Direct Contact Information:",
    `Email: ${PUBLIC_ADMIN_EMAIL}`,
    `Phone: ${PUBLIC_PHONE}`,
    "",
    "Best Regards,",
    `${BUSINESS_NAME} Team`,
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

  // Email 1: Admin Notification
  const adminEmail = buildAdminNotificationEmail(context);
  const safeSenderName = sanitizeHeaderField(values.name) || "Website Visitor";

  await transporter.sendMail({
    from: `"${BUSINESS_NAME} Website" <${config.user}>`,
    to: config.adminEmail,
    replyTo: `"${safeSenderName}" <${values.email}>`,
    subject: adminEmail.subject,
    html: adminEmail.html,
    text: adminEmail.text,
  });

  // Email 2: Customer Confirmation (separate email)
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
      "[ContactMailer] Admin notification succeeded, but customer confirmation email failed:",
      customerError instanceof Error ? customerError.message : customerError
    );
    return { adminSent: true, customerSent: false };
  }
}
