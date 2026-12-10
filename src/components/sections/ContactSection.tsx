"use client";

import { SlideIn } from "@/components/animations/MotionPrimitives";
import ContactForm from "@/components/forms/ContactForm";
import { SITE_IDENTITY } from "@/data/site-config";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <SlideIn direction="left" className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>Contact {SITE_IDENTITY.name}</span>
            </div>

            <h2
              id="contact-heading"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
            >
              Discuss Your Next{" "}
              <span className="text-[#153B70]">Construction</span>{" "}
              <span className="text-[#2185C5]">Project</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Share your property, architectural design, or construction
              requirements with our team.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${SITE_IDENTITY.phone}`}
                className="block rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#2185C5]/50"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Phone Number
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-[#172033]">
                  {SITE_IDENTITY.phone}
                </p>
              </a>

              <a
                href={`mailto:${SITE_IDENTITY.email}`}
                className="block rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#2185C5]/50"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Email Address
                </p>
                <p className="mt-0.5 break-all font-display text-base font-bold text-[#172033]">
                  {SITE_IDENTITY.email}
                </p>
              </a>
            </div>
          </SlideIn>

          <SlideIn direction="right" className="lg:col-span-7">
            <ContactForm showQuickConnect={true} />
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
