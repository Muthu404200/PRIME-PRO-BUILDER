"use client";

import Link from "next/link";
import { ArrowRight, Building2, Compass, Landmark } from "lucide-react";
import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { SITE_IDENTITY } from "@/data/site-config";

const DISCIPLINES = [
  {
    icon: Landmark,
    title: "Real Estate",
    summary:
      "Buying and selling land and buildings across both company-owned properties and external property owners.",
    color: "text-[#153B70] bg-[#153B70]/8",
  },
  {
    icon: Compass,
    title: "Architecture & Design",
    summary:
      "Architectural building design, residential planning, detailed 2D floor plans, and 3D elevation design.",
    color: "text-[#2185C5] bg-[#2185C5]/10",
  },
  {
    icon: Building2,
    title: "Construction",
    summary:
      "Residential construction, commercial construction, and custom builds shaped directly to customer needs.",
    color: "text-[#E97824] bg-[#E97824]/10",
  },
];

export default function HomeIntroSection() {
  return (
    <section
      id="company-intro"
      aria-labelledby="home-intro-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <SlideUp className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>Who We Are</span>
            </div>

            <h2
              id="home-intro-heading"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold leading-[1.14] tracking-[-0.02em] text-[#172033]"
            >
              {SITE_IDENTITY.tagline}
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#64748B]">
              Prime Pro Builder connects three essential pillars under one
              roof—real estate land and building transactions, thoughtful
              architectural planning, and disciplined residential and commercial
              construction.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Whether you are acquiring or selling land and buildings, seeking
              2D floor plans and 3D elevation designs, or preparing to build from
              the ground up, our workflow keeps every decision aligned.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#153B70] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-[#0F2B54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
              >
                <span>About Prime Pro Builder</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </SlideUp>

          {/* Right Three-Pillar Summary */}
          <StaggerReveal className="lg:col-span-6 space-y-4">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(21,59,112,0.04)] transition-colors hover:border-[#2185C5]/45">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#172033]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
