"use client";

import { SlideIn, SlideUp } from "@/components/animations/MotionPrimitives";
import ContactForm from "@/components/forms/ContactForm";
import { SITE_IDENTITY } from "@/data/site-config";

export default function ContactPageView() {
  return (
    <div className="overflow-x-hidden">
      {/* Contact Hero Header */}
      <section
        aria-labelledby="contact-page-heading"
        className="border-b border-[#E2E8F0] bg-white bg-architectural-grid pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-36"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SlideUp className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>Contact Prime Pro Builder</span>
            </div>

            <h1
              id="contact-page-heading"
              className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#172033]"
            >
              Let&apos;s Discuss Your{" "}
              <span className="text-[#153B70]">Property</span>,{" "}
              <span className="text-[#2185C5]">Design</span> or{" "}
              <span className="text-[#E97824]">Build</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#64748B]">
              Reach out for land and building enquiries, 2D floor plans and 3D
              elevations, or custom residential and commercial construction.
            </p>
          </SlideUp>
        </div>
      </section>

      {/* Main Two-Column Section: LEFT = Google Maps Embed Only | RIGHT = Enquiry Form + Integrated Quick Connect */}
      <section className="bg-[#F7F8FA] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* LEFT COLUMN: Google Maps Embed Only */}
            <SlideIn direction="left" className="lg:col-span-5 flex">
              <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(21,59,112,0.08)]">
                <div className="relative min-h-[300px] sm:min-h-[380px] flex-1 w-full bg-[#E2E8F0]">
                  <iframe
                    title="Prime Pro Builder Location Map"
                    src={SITE_IDENTITY.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </div>
            </SlideIn>

            {/* RIGHT COLUMN: Enquiry Form with Integrated Quick Connect */}
            <SlideIn direction="right" className="lg:col-span-7">
              <ContactForm showQuickConnect={true} />
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  );
}
