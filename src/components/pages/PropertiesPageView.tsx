"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  CheckCircle2,
  Handshake,
  Landmark,
  Phone,
} from "lucide-react";
import {
  ImageReveal,
  SlideIn,
  SlideUp,
} from "@/components/animations/MotionPrimitives";
import { SITE_IDENTITY } from "@/data/site-config";

const BUY_POINTS = [
  "Residential plots and development-ready land parcels",
  "Commercial land suitable for business or mixed-use builds",
  "Existing residential or commercial buildings",
  "Direct evaluation with property owners seeking a straightforward sale",
];

const SELL_POINTS = [
  "Company-owned land and building opportunities",
  "Properties represented from external property owners",
  "Clear coordination on site visits, requirements, and next steps",
  "Optional architectural planning & construction support post-purchase",
];

export default function PropertiesPageView() {
  return (
    <div className="overflow-x-hidden">
      {/* Properties Hero */}
      <section
        aria-labelledby="properties-hero-heading"
        className="relative overflow-hidden bg-white bg-architectural-grid pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <SlideUp className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
                <span
                  className="h-2 w-2 rounded-full bg-[#E97824]"
                  aria-hidden="true"
                />
                <span>Real Estate Division</span>
              </div>

              <h1
                id="properties-hero-heading"
                className="mt-6 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#172033]"
              >
                Buying &amp; Selling{" "}
                <span className="text-[#153B70]">Land</span> &amp;{" "}
                <span className="text-[#2185C5]">Buildings</span> With Clarity
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#64748B]">
                Prime Pro Builder buys and sells land and buildings across both
                company-held assets and properties belonging to external
                property owners—providing direct, personal consultation rather
                than an impersonal listing portal.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-colors hover:bg-[#D16617]"
                >
                  <span>Discuss a Property</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${SITE_IDENTITY.phone}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153B70] transition-colors hover:bg-[#F7F8FA]"
                >
                  <Phone
                    className="h-4 w-4 text-[#E97824]"
                    aria-hidden="true"
                  />
                  <span>{SITE_IDENTITY.phone}</span>
                </a>
              </div>
            </SlideUp>

            <ImageReveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_24px_60px_rgba(21,59,112,0.12)]">
                <Image
                  src="/images/arch-commercial.jpg"
                  alt="Commercial building and developed urban property representing Prime Pro Builder real estate services"
                  fill
                  preload={true}
                  loading="eager"
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* A. We Buy Properties */}
      <section
        id="we-buy"
        aria-labelledby="we-buy-heading"
        className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <ImageReveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <Image
                  src="/images/arch-residential.jpg"
                  alt="Residential property and landscaped plot visual for property acquisition"
                  fill
                  sizes="(max-width: 1023px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            <SlideIn
              direction="right"
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#153B70] text-white">
                <Landmark className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2
                id="we-buy-heading"
                className="mt-5 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
              >
                We Buy Properties
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                {SITE_IDENTITY.name} is actively interested in acquiring land
                and existing buildings. If you own land or a built property and
                are considering a direct sale, we invite you to connect with
                our team for an evaluation.
              </p>

              <ul className="mt-6 space-y-3">
                {BUY_POINTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#172033]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#153B70]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#153B70] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#0F2B54]"
                >
                  <span>Offer Your Property</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* B. We Sell Properties */}
      <section
        id="we-sell"
        aria-labelledby="we-sell-heading"
        className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <SlideIn direction="left" className="lg:col-span-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2185C5] text-white">
                <Building className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2
                id="we-sell-heading"
                className="mt-5 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
              >
                We Sell Properties
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                Customers looking to purchase land or buildings can approach{" "}
                {SITE_IDENTITY.name} directly. We assist buyers across both
                company-held properties and external owner opportunities based
                on your specific purpose and requirements.
              </p>

              <ul className="mt-6 space-y-3">
                {SELL_POINTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#172033]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2185C5]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#D16617]"
                >
                  <span>Enquire About Buying</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SlideIn>

            <ImageReveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-sm">
                <Image
                  src="/images/hero-architecture.jpg"
                  alt="Modern architectural building representing residential and commercial property sales"
                  fill
                  sizes="(max-width: 1023px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* C. Property Consultation */}
      <section
        id="property-consultation"
        aria-labelledby="prop-consult-heading"
        className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20"
      >
        <SlideUp className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 sm:p-12 text-center shadow-[0_20px_50px_rgba(21,59,112,0.06)]">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#92236F]/10 text-[#92236F]">
              <Handshake className="h-7 w-7" aria-hidden="true" />
            </span>

            <h2
              id="prop-consult-heading"
              className="mt-6 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
            >
              Property Consultation for Buyers &amp; Sellers
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#64748B]">
              Whether you are looking to sell land or a building, or searching
              for the right site for your future residence or commercial space,
              share your requirements directly with {SITE_IDENTITY.name}.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#D16617]"
              >
                <span>Schedule a Property Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/architecture"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153B70] transition-colors hover:bg-[#F7F8FA]"
              >
                View Design &amp; Build Options
              </Link>
            </div>
          </div>
        </SlideUp>
      </section>
    </div>
  );
}
