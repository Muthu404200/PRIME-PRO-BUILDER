"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import {
  sanitizeContactPayload,
  validateContactFields,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/contact-validation";
import {
  CONTACT_SERVICE_OPTIONS,
  SITE_IDENTITY,
  getWhatsAppUrl,
} from "@/data/site-config";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  subject: "",
  message: "",
};

type SubmitStatus = "idle" | "sent" | "partial" | "failed";

interface ContactApiResponse {
  ok: boolean;
  status: "sent" | "partial" | "failed" | "validation_error" | "duplicate";
  message: string;
  errors?: ContactFieldErrors;
}

function FacebookIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactFormProps {
  showQuickConnect?: boolean;
}

export default function ContactForm({
  showQuickConnect = false,
}: ContactFormProps) {
  const formStartedAtRef = useRef<number>(0);
  const submittingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitStatus !== "idle") {
      setSubmitStatus("idle");
      setFeedbackMessage("");
    }
  };

  const focusFirstInvalidField = (fieldErrors: ContactFieldErrors) => {
    const orderedFields: (keyof ContactFormValues)[] = [
      "name",
      "email",
      "phone",
      "service",
      "location",
      "subject",
      "message",
    ];
    const firstKey = orderedFields.find((key) => Boolean(fieldErrors[key]));
    if (!firstKey || !formRef.current) return;
    const el = formRef.current.elements.namedItem(firstKey);
    if (el instanceof HTMLElement) {
      el.focus();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    const sanitized = sanitizeContactPayload(values);
    const validation = validateContactFields(sanitized);

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitStatus("failed");
      setFeedbackMessage(
        "Please complete all required fields accurately before submitting."
      );
      focusFirstInvalidField(validation.errors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});
    setSubmitStatus("idle");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...sanitized,
          companyWebsite: honeypot,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
          focusFirstInvalidField(data.errors);
        }
        setSubmitStatus("failed");
        setFeedbackMessage(
          data?.message ||
            (response.status === 429
              ? "Too many requests right now. Please wait a moment and try again."
              : "We could not submit your enquiry right now. Please try again.")
        );
        return;
      }

      setSubmitStatus(
        response.status === 207 || data.status === "partial" ? "partial" : "sent"
      );
      setFeedbackMessage(data.message);
      setValues(INITIAL_VALUES);
      setHoneypot("");
      formStartedAtRef.current = Date.now();
    } catch {
      setSubmitStatus("failed");
      setFeedbackMessage(
        `A network error occurred while sending your enquiry. Please check your connection or call ${SITE_IDENTITY.phone}.`
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(21,59,112,0.08)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#153B70] via-[#2185C5] to-[#E97824]"
      />

      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033]">
        Send an Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#64748B]">
        Share your requirements below and receive an automatic acknowledgement
        email from our team.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-5"
      >
        {/* Honeypot spam protection */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="companyWebsite">Company Website</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#172033]"
            >
              Full Name <span className="text-[#E97824]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.name
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#172033]"
            >
              Email Address <span className="text-[#E97824]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={160}
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Phone Number */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#172033]"
            >
              Phone Number <span className="text-[#E97824]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              maxLength={24}
              autoComplete="tel"
              placeholder="+91 98408 68380"
              value={values.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            />
            {errors.phone && (
              <p
                id="contact-phone-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Service Interested In */}
          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-semibold text-[#172033]"
            >
              Service Interested In <span className="text-[#E97824]">*</span>
            </label>
            <select
              id="contact-service"
              name="service"
              required
              value={values.service}
              onChange={(e) => handleFieldChange("service", e.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={
                errors.service ? "contact-service-error" : undefined
              }
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                values.service ? "text-[#172033]" : "text-[#64748B]"
              } ${
                errors.service
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            >
              <option value="">Select a service</option>
              {CONTACT_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option} className="text-[#172033]">
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p
                id="contact-service-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.service}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Project Location */}
          <div>
            <label
              htmlFor="contact-location"
              className="block text-sm font-semibold text-[#172033]"
            >
              Project Location
            </label>
            <input
              id="contact-location"
              name="location"
              type="text"
              maxLength={150}
              placeholder="City, area, or neighbourhood"
              value={values.location}
              onChange={(e) => handleFieldChange("location", e.target.value)}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={
                errors.location ? "contact-location-error" : undefined
              }
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.location
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            />
            {errors.location && (
              <p
                id="contact-location-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.location}
              </p>
            )}
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[#172033]"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={140}
              placeholder="Brief subject for your enquiry"
              value={values.subject}
              onChange={(e) => handleFieldChange("subject", e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.subject
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
              }`}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.subject}
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#172033]"
          >
            Message <span className="text-[#E97824]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            maxLength={3000}
            placeholder="Describe your property, architectural design, or construction requirements..."
            value={values.message}
            onChange={(e) => handleFieldChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className={`mt-1.5 block w-full rounded-lg border bg-[#F7F8FA] px-4 py-3 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.message
                ? "border-red-500 focus:ring-red-500/20"
                : "border-[#E2E8F0] focus:border-[#2185C5] focus:ring-[#2185C5]/20"
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Status Notification */}
        {submitStatus !== "idle" && feedbackMessage && (
          <div
            role={submitStatus === "failed" ? "alert" : "status"}
            aria-live={submitStatus === "failed" ? "assertive" : "polite"}
            className={`rounded-xl border p-4 text-sm font-medium ${
              submitStatus === "sent"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : submitStatus === "partial"
                  ? "border-amber-200 bg-amber-50 text-amber-900"
                  : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {feedbackMessage}
          </div>
        )}

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-all duration-200 hover:bg-[#D16617] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70]"
          >
            {isSubmitting ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>Send Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Integrated Quick Connect Options inside Enquiry Form Container */}
      {showQuickConnect && (
        <div className="mt-7 border-t border-[#E2E8F0] pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
            Quick Connect
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Prime Pro Builder on WhatsApp with predefined enquiry message"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-2.5 py-2.5 text-xs sm:px-3.5 sm:text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={SITE_IDENTITY.phoneHref}
              aria-label={`Call Prime Pro Builder at ${SITE_IDENTITY.phone}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#153B70] px-2.5 py-2.5 text-xs sm:px-3.5 sm:text-sm font-semibold text-white transition-colors hover:bg-[#0F2B54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>

            <a
              href={SITE_IDENTITY.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                SITE_IDENTITY.social.facebookConfigured
                  ? "Visit Prime Pro Builder on Facebook"
                  : "Facebook (configurable placeholder URL)"
              }
              title={
                SITE_IDENTITY.social.facebookConfigured
                  ? "Prime Pro Builder Facebook"
                  : "Configure NEXT_PUBLIC_FACEBOOK_URL for official page"
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#153B70]/20 bg-[#F7F8FA] px-2.5 py-2.5 text-xs sm:px-3.5 sm:text-sm font-semibold text-[#153B70] transition-colors hover:border-[#2185C5] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
            >
              <FacebookIcon />
              <span>Facebook</span>
            </a>

            <a
              href={SITE_IDENTITY.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                SITE_IDENTITY.social.instagramConfigured
                  ? "Visit Prime Pro Builder on Instagram"
                  : "Instagram (configurable placeholder URL)"
              }
              title={
                SITE_IDENTITY.social.instagramConfigured
                  ? "Prime Pro Builder Instagram"
                  : "Configure NEXT_PUBLIC_INSTAGRAM_URL for official profile"
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#92236F]/25 bg-[#F7F8FA] px-2.5 py-2.5 text-xs sm:px-3.5 sm:text-sm font-semibold text-[#92236F] transition-colors hover:border-[#E97824] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
            >
              <InstagramIcon />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
