export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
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

const PHONE_ALLOWED_REGEX = /^[+\d\s().-]{7,20}$/;

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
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
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    errors.phone = "Please enter a valid contact phone number.";
  }

  if (values.subject.length < 2) {
    errors.subject = "Please select or enter a subject or service.";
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
