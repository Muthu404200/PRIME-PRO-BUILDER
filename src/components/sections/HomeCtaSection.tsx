"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SlideUp } from "@/components/animations/MotionPrimitives";
import { SITE_IDENTITY } from "@/data/site-config";

export default function HomeCtaSection() {
  return (
    <section
      id="home-cta"
      aria-labelledby="home-cta-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp>
          <div className="relative overflow-hidden rounded-3xl border border-[#153B70]/15 bg-gradient-to-br from-[#153B70] via-[#153B70] to-[#0F2B54] p-8 sm:p-12 lg:p-14 text-white shadow-[0_24px_60px_rgba(21,59,112,0.16)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#2185C5]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E97824]/15 blur-2xl"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E97824]">
                  Real Estate &bull; Architecture &bull; Construction
                </p>
                <h2
                  id="home-cta-heading"
                  className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
                >
                  Planning a Property Transaction, Custom Design, or New Build?
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D8E5F5]">
                  Speak with {SITE_IDENTITY.name} about buying or selling land
                  and buildings, commissioning 2D floor plans and 3D elevations,
                  or starting a residential or commercial build.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 sm:flex-row lg:shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg transition-colors hover:bg-[#D16617] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${SITE_IDENTITY.phone}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
                >
                  <Phone
                    className="h-4 w-4 text-[#E97824]"
                    aria-hidden="true"
                  />
                  <span>{SITE_IDENTITY.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </SlideUp>
      </div>
    </section>
  );
}
