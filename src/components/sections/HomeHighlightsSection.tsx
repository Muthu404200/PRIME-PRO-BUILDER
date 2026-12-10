"use client";

import { Building2, CheckCircle2, Compass, Landmark } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { WHY_CHOOSE_HIGHLIGHTS } from "@/data/site-config";

const EXECUTION_PILLARS = [
  {
    id: "real-estate",
    icon: Landmark,
    step: "01",
    title: "Real Estate",
    description:
      "Direct property support for owners and buyers seeking reliable land and building transactions.",
    points: [
      "Land and building buying and selling",
      "Working with property owners and prospective buyers",
      "Professional property transaction assistance",
    ],
    badgeClass: "text-[#153B70] bg-[#153B70]/8",
    borderAccent: "border-t-[#153B70]",
  },
  {
    id: "architecture-design",
    icon: Compass,
    step: "02",
    title: "Architecture & Design",
    description:
      "Structured spatial planning and elevation design tailored to plot dimensions and everyday function.",
    points: [
      "Building planning and spatial layout",
      "Architectural design tailored to site needs",
      "Detailed 2D floor plans",
      "Photorealistic 3D elevation concepts",
    ],
    badgeClass: "text-[#2185C5] bg-[#2185C5]/10",
    borderAccent: "border-t-[#2185C5]",
  },
  {
    id: "construction",
    icon: Building2,
    step: "03",
    title: "Construction",
    description:
      "Disciplined structural execution and finishing built around agreed specifications and quality control.",
    points: [
      "Custom residential construction",
      "Commercial building construction",
      "Coordinated project planning and execution",
    ],
    badgeClass: "text-[#E97824] bg-[#E97824]/10",
    borderAccent: "border-t-[#E97824]",
  },
];

export default function HomeHighlightsSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SlideUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>Our Approach</span>
            </div>

            <h2
              id="why-heading"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
            >
              Principled Execution Across{" "}
              <span className="text-[#2185C5]">Every Stage</span>
            </h2>
          </SlideUp>

          <SlideUp delay={0.14} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B]">
              From property acquisition and architectural planning to final
              construction delivery, every stage follows clear standards and
              accountable coordination.
            </p>
          </SlideUp>
        </div>

        {/* Three Business Area Execution Blocks */}
        <StaggerReveal
          amount={0.1}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {EXECUTION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.id} className="h-full">
                <motion.article
                  whileHover={reduced ? undefined : { y: -5 }}
                  transition={{ duration: 0.2 }}
                  className={`flex h-full flex-col rounded-2xl border border-[#E2E8F0] border-t-4 ${pillar.borderAccent} bg-[#F7F8FA] p-6 sm:p-7 shadow-[0_8px_24px_rgba(21,59,112,0.04)] transition-colors hover:bg-white`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${pillar.badgeClass}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#64748B]">
                      STAGE {pillar.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-extrabold text-[#172033]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#172033]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2185C5]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        {/* Core Operating Values Strip */}
        <StaggerReveal
          amount={0.12}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_CHOOSE_HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.id}>
              <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] px-5 py-4">
                <h3 className="font-display text-sm font-bold text-[#153B70]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
