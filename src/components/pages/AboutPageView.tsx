"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  Landmark,
  Target,
} from "lucide-react";
import {
  ImageReveal,
  SectionReveal,
  SlideIn,
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import {
  SITE_IDENTITY,
  WHY_CHOOSE_HIGHLIGHTS,
  WORKING_PROCESS_STEPS,
} from "@/data/site-config";

const EXPERTISE_CARDS = [
  {
    icon: Landmark,
    title: "Land & Building Transactions",
    description:
      "Buying and selling residential or commercial land and buildings—handling both company-owned holdings and properties from external owners.",
    accent: "text-[#153B70] bg-[#153B70]/8",
  },
  {
    icon: Compass,
    title: "Architectural Planning & 2D Plans",
    description:
      "Residential building planning and precise 2D floor plans structured around daylight, flow, plot orientation, and practical room utility.",
    accent: "text-[#2185C5] bg-[#2185C5]/10",
  },
  {
    icon: Eye,
    title: "Building Design & 3D Elevations",
    description:
      "Contemporary architectural building design and 3D elevation concepts that preview facade materials, massing, and proportions before construction.",
    accent: "text-[#92236F] bg-[#92236F]/10",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Construction",
    description:
      "Execution of custom homes, commercial buildings, and tailored structures delivered to customer specifications and engineering discipline.",
    accent: "text-[#E97824] bg-[#E97824]/10",
  },
];

export default function AboutPageView() {
  const reduced = useReducedMotion();

  return (
    <div className="overflow-x-hidden">
      {/* A. About Hero */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-white bg-architectural-grid pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <SlideUp className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
                <span
                  className="h-2 w-2 rounded-full bg-[#92236F]"
                  aria-hidden="true"
                />
                <span>About Prime Pro Builder</span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-6 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#172033]"
              >
                Connecting{" "}
                <span className="text-[#153B70]">Real Estate</span>,{" "}
                <span className="text-[#2185C5]">Architecture</span> &amp;{" "}
                <span className="text-[#E97824]">Construction</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#64748B]">
                {SITE_IDENTITY.tagline} Prime Pro Builder brings property
                acquisition and sales, architectural design, and custom building
                execution together under one transparent, customer-focused
                practice.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-colors hover:bg-[#D16617]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/architecture"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153B70] transition-colors hover:bg-[#F7F8FA]"
                >
                  Explore Architecture
                </Link>
              </div>
            </SlideUp>

            <ImageReveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_24px_60px_rgba(21,59,112,0.12)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hero-architecture.jpg"
                    alt="Contemporary commercial and residential building crafted with concrete, steel, and glass"
                    fill
                    preload={true}
                    loading="eager"
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* B. Who We Are */}
      <section
        aria-labelledby="who-we-are-heading"
        className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <SlideIn direction="left" className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#92236F]">
                Who We Are
              </p>
              <h2
                id="who-we-are-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
              >
                One Team Across Land, Design &amp; Build
              </h2>
            </SlideIn>

            <SlideIn
              direction="right"
              className="lg:col-span-7 space-y-4 text-base leading-relaxed text-[#64748B]"
            >
              <p>
                {SITE_IDENTITY.name} serves clients across three complementary
                disciplines: buying and selling land and buildings (including
                company-owned properties and properties from external owners),
                architectural planning with 2D floor plans and 3D elevations,
                and residential and commercial construction.
              </p>
              <p>
                By uniting real estate insight with architectural design and
                field execution, we help property owners, buyers, and builders
                move forward without disconnected handoffs or unclear scope.
              </p>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* C & D. Our Vision & Our Mission */}
      <section
        aria-labelledby="vision-mission-heading"
        className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="vision-mission-heading" className="sr-only">
            Our Vision and Mission
          </h2>
          <StaggerReveal className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <StaggerItem>
              <article className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#153B70] text-white">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#172033]">
                  Our Vision
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  To be a trusted partner where property opportunities,
                  thoughtful architectural design, and enduring construction
                  quality come together seamlessly—creating spaces built for
                  long-term value and everyday comfort.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E97824] text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#172033]">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  To deliver transparent property transactions, practical 2D and
                  3D architectural planning, and reliable residential and
                  commercial construction tailored strictly around each
                  customer&apos;s functional goals, budget clarity, and site
                  potential.
                </p>
              </article>
            </StaggerItem>
          </StaggerReveal>
        </div>
      </section>

      {/* E. Our Expertise */}
      <section
        aria-labelledby="expertise-heading"
        className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SlideUp className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2185C5]">
              Our Expertise
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
            >
              Core Capabilities Built Around Your Goals
            </h2>
          </SlideUp>

          <StaggerReveal
            amount={0.1}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {EXPERTISE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.title}>
                  <motion.article
                    whileHover={reduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs"
                  >
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.accent}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#172033]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#64748B]">
                      {card.description}
                    </p>
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </section>

      {/* F. Why Prime Pro Builder */}
      <section
        aria-labelledby="why-ppb-heading"
        className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <ImageReveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA]">
                <Image
                  src="/images/arch-interior.jpg"
                  alt="Modern architectural interior space showcasing daylight and structural clarity"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            <div className="lg:col-span-7">
              <SlideUp>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#92236F]">
                  Why Prime Pro Builder
                </p>
                <h2
                  id="why-ppb-heading"
                  className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
                >
                  An Approach Centered on Clarity &amp; Craft
                </h2>
              </SlideUp>

              <StaggerReveal
                amount={0.12}
                className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {WHY_CHOOSE_HIGHLIGHTS.map((item) => (
                  <StaggerItem key={item.id}>
                    <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-5">
                      <h3 className="font-display text-base font-bold text-[#153B70]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </div>
          </div>
        </div>
      </section>

      {/* G. Our Working Process */}
      <section
        aria-labelledby="about-process-heading"
        className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SlideUp className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E97824]">
              Our Working Process
            </p>
            <h2
              id="about-process-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
            >
              Step-by-Step Collaboration From Concept to Handover
            </h2>
          </SlideUp>

          <StaggerReveal
            amount={0.08}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WORKING_PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.step}>
                <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <span className="font-display text-sm font-extrabold tracking-widest text-[#E97824]">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#172033]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* H. Contact CTA */}
      <section
        aria-labelledby="about-cta-heading"
        className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <SectionReveal className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="about-cta-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#172033]"
          >
            Ready to Discuss Your Property or Building Plans?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#64748B]">
            Reach out to {SITE_IDENTITY.name} to explore land and building
            transactions, custom architectural planning, or residential and
            commercial construction.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#D16617]"
            >
              <span>Contact Prime Pro Builder</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/properties"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153B70] transition-colors hover:bg-[#F7F8FA]"
            >
              Explore Real Estate Services
            </Link>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
