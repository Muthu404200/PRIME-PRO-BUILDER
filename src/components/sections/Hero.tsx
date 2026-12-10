"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAPContext } from "@/components/animations/GSAPProvider";
import {
  ScrollReveal,
  fadeUpVariants,
  staggerContainerVariants,
} from "@/components/animations/MotionPrimitives";
import HouseLoader from "@/components/3d/HouseLoader";

const HouseScene = dynamic(() => import("@/components/3d/HouseScene"), {
  ssr: false,
  loading: () => (
    <div className="relative h-full w-full bg-[#F7F8FA]">
      <HouseLoader />
    </div>
  ),
});

const CAPABILITY_PILLARS = [
  {
    code: "01",
    accent: "text-[#153B70]",
    bar: "bg-[#153B70]",
    title: "Pre-Construction Planning",
    description:
      "Site feasibility, budgeting clarity, and coordinated scheduling prior to groundbreak.",
  },
  {
    code: "02",
    accent: "text-[#2185C5]",
    bar: "bg-[#2185C5]",
    title: "Structural & Turnkey Execution",
    description:
      "Residential and commercial construction built to architectural drawings and engineering specs.",
  },
  {
    code: "03",
    accent: "text-[#92236F]",
    bar: "bg-[#E97824]",
    title: "Quality & Safety Discipline",
    description:
      "Consistent material verification, structured site supervision, and reliable milestone delivery.",
  },
];

export default function Hero() {
  const reducedMotionHook = useReducedMotion();
  const { loaderComplete, prefersReducedMotion, scrollToTarget } =
    useGSAPContext();
  const skipMotion = Boolean(reducedMotionHook || prefersReducedMotion);

  const handleAnchorScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    event.preventDefault();
    scrollToTarget(target);
  };

  const heroAnimateState = skipMotion || loaderComplete ? "visible" : "hidden";

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white bg-architectural-grid pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural color wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(33,133,197,0.09)_0%,rgba(255,255,255,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(233,120,36,0.07)_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column: Brand Value Proposition & Actions */}
          <motion.div
            variants={staggerContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <motion.div
              variants={fadeUpVariants}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>Building &amp; Construction Services</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={fadeUpVariants}
              className="mt-6 font-display text-[2.125rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#172033]"
            >
              Building With Precision,{" "}
              <span className="text-[#153B70]">Engineering</span> With{" "}
              <span className="relative inline-block text-[#2185C5]">
                Integrity
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[4px] w-full rounded-full bg-[#E97824]"
                />
              </span>
              <span className="text-[#E97824]">.</span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#64748B]"
            >
              Prime Pro Builder delivers residential and commercial construction
              grounded in structural discipline, clear project coordination, and
              lasting architectural craftsmanship.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              id="hero-cta"
              variants={fadeUpVariants}
              className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
            >
              <a
                href="#hero-pillars"
                onClick={(e) => handleAnchorScroll(e, "#hero-pillars")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-all duration-200 hover:bg-[#D16617] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70]"
              >
                <span>Request a Consultation</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <a
                href="#hero-showcase"
                onClick={(e) => handleAnchorScroll(e, "#hero-showcase")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153B70] transition-all duration-200 hover:border-[#153B70] hover:bg-[#F7F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
              >
                <span>Explore Our Capabilities</span>
              </a>
            </motion.div>

            {/* Subtle Brand Alignment Note */}
            <motion.p
              variants={fadeUpVariants}
              className="mt-5 text-xs sm:text-sm text-[#64748B]"
            >
              Dedicated project execution across{" "}
              <span className="font-semibold text-[#172033]">
                Commercial Builds
              </span>
              ,{" "}
              <span className="font-semibold text-[#172033]">
                Custom Residential
              </span>
              , and{" "}
              <span className="font-semibold text-[#172033]">
                Structural Renovations
              </span>
              .
            </motion.p>
          </motion.div>

          {/* Right Column: Interactive 3D Architectural Showcase */}
          <motion.div
            id="hero-showcase"
            variants={fadeUpVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            transition={{ delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Architectural corner framing accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 h-10 w-10 border-t-[3px] border-l-[3px] border-[#153B70] rounded-tl-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 sm:-bottom-3 sm:-right-3 h-10 w-10 border-b-[3px] border-r-[3px] border-[#E97824] rounded-br-md"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_24px_60px_rgba(21,59,112,0.12)]">
                <div className="relative h-[340px] sm:h-[420px] lg:h-[470px] xl:h-[500px] w-full overflow-hidden">
                  <HouseScene />
                </div>

                {/* Clean Architectural Spec Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] bg-white px-5 py-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#153B70]">
                      Architectural Execution
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#64748B]">
                      Design-Build &bull; Structural Framing &bull; Turnkey
                    </p>
                  </div>

                  {/* Minimalist 3-bar motif echoing the Prime Pro Builder logo */}
                  <div
                    className="flex items-end gap-1 shrink-0"
                    aria-hidden="true"
                  >
                    <span className="h-4 w-1.5 rounded-t-xs bg-[#E97824]" />
                    <span className="h-6 w-1.5 rounded-t-xs bg-[#153B70]" />
                    <span className="h-5 w-1.5 rounded-t-xs bg-[#2185C5]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Capability Pillars Strip */}
        <div
          id="hero-pillars"
          className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-1 gap-5 border-t border-[#E2E8F0] pt-10 md:grid-cols-3 md:gap-6"
        >
          {CAPABILITY_PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.code}
              preset="card"
              delay={idx * 0.14}
              className="h-full"
            >
              <article className="group h-full rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-6 transition-all duration-200 hover:border-[#2185C5]/40 hover:bg-white hover:shadow-[0_12px_30px_rgba(21,59,112,0.06)]">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-sm font-extrabold tracking-widest ${pillar.accent}`}
                  >
                    {pillar.code}
                  </span>
                  <span
                    className={`h-1 w-8 rounded-full ${pillar.bar} transition-all duration-200 group-hover:w-12`}
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-4 font-display text-base sm:text-lg font-bold text-[#172033]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {pillar.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
