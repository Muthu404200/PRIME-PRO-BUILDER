import { CONTACT_SERVICE_OPTIONS } from "@/data/site-config";

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionPayload extends ContactFormValues {
  companyWebsite?: string;
  formStartedAt?: number;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const PHONE_ALLOWED_REGEX = /^[+\d\s().-]{7,24}$/;

const ALLOWED_SERVICES = new Set<string>(CONTACT_SERVICE_OPTIONS);

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeContactPayload(
  raw: Partial<Record<keyof ContactFormValues, unknown>>
): ContactFormValues {
  return {
    name: sanitizeSingleLine(raw.name, 100),
    email: sanitizeSingleLine(raw.email, 160).toLowerCase(),
    phone: sanitizeSingleLine(raw.phone, 24),
    service: sanitizeSingleLine(raw.service, 100),
    location: sanitizeSingleLine(raw.location, 150),
    subject: sanitizeSingleLine(raw.subject, 140),
    message: sanitizeMultiLine(raw.message, 3000),
  };
}

export function validateContactFields(values: ContactFormValues): {
  valid: boolean;
  errors: ContactFieldErrors;
} {
  const errors: ContactFieldErrors = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!values.email || !EMAIL_REGEX.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const digitsOnly = values.phone.replace(/\D/g, "");
  if (
    !values.phone ||
    !PHONE_ALLOWED_REGEX.test(values.phone) ||
    digitsOnly.length < 10 ||
    digitsOnly.length > 15
  ) {
    errors.phone =
      "Please enter a valid phone number (10 to 15 digits, e.g., +91 98408 68380).";
  }

  if (!values.service || !ALLOWED_SERVICES.has(values.service)) {
    errors.service = "Please select the service you are interested in.";
  }

  if (values.location.length > 0 && values.location.length < 2) {
    errors.location = "Please enter a valid project location (at least 2 characters).";
  }

  if (values.subject.length > 0 && values.subject.length < 2) {
    errors.subject = "Please enter a clearer subject (at least 2 characters).";
  }

  if (values.message.length < 10) {
    errors.message =
      "Please share a brief message about your enquiry (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
