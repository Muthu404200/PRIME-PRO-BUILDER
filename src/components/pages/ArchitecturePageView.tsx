"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { ScrollSmoother } from "@/lib/gsap";
import {
  ImageReveal,
  ScrollReveal,
  SectionReveal,
  SlideUp,
} from "@/components/animations/MotionPrimitives";
import {
  ARCHITECTURE_CATEGORIES,
  ARCHITECTURE_SAMPLE_PROJECTS,
  type ArchitectureCategory,
  type ArchitectureSampleProject,
} from "@/data/architecture-projects";

export default function ArchitecturePageView() {
  const reduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<ArchitectureCategory>("All");
  const [lightboxItem, setLightboxItem] =
    useState<ArchitectureSampleProject | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? ARCHITECTURE_SAMPLE_PROJECTS
      : ARCHITECTURE_SAMPLE_PROJECTS.filter(
          (item) => item.category === selectedCategory
        );

  useEffect(() => {
    if (!lightboxItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const smoother = ScrollSmoother.get();
    const wasPaused = smoother ? smoother.paused() : false;
    if (smoother) {
      smoother.paused(true);
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (smoother) {
        smoother.paused(wasPaused);
      }
    };
  }, [lightboxItem]);

  const lightboxNode =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="arch-lightbox-title"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightboxItem(null)}
                className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#0F2B54]/85 p-3 sm:p-6 backdrop-blur-sm"
              >
                <motion.div
                  initial={reduced ? false : { scale: 0.96, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { scale: 0.96, opacity: 0, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
                >
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close image preview"
                    className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/95 text-[#153B70] shadow-md transition-colors hover:bg-[#E97824] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center justify-center overflow-hidden bg-[#F7F8FA] p-2 sm:p-4">
                    <Image
                      src={lightboxItem.image}
                      alt={lightboxItem.alt}
                      width={1200}
                      height={896}
                      sizes="(max-width: 1023px) 92vw, 860px"
                      className="max-h-[58dvh] sm:max-h-[65dvh] w-auto max-w-full rounded-lg object-contain"
                    />
                  </div>

                  <div className="overflow-y-auto border-t border-[#E2E8F0] bg-white p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E97824]">
                        {lightboxItem.category}
                      </span>
                      <span className="text-xs text-[#64748B]">&bull;</span>
                      <span className="text-xs font-semibold text-[#153B70]">
                        {lightboxItem.label}
                      </span>
                      <span className="rounded-full bg-[#92236F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#92236F]">
                        Sample Concept
                      </span>
                    </div>
                    <h3
                      id="arch-lightbox-title"
                      className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[#172033]"
                    >
                      {lightboxItem.focus}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                      {lightboxItem.summary}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <div className="overflow-x-hidden">
      {/* A. Architecture Hero */}
      <section
        aria-labelledby="arch-hero-heading"
        className="relative overflow-hidden bg-white bg-architectural-grid pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-36 lg:pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <SlideUp className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-3.5 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#2185C5]"
                  aria-hidden="true"
                />
                <span>Architecture &amp; Design Portfolio</span>
              </div>

              <h1
                id="arch-hero-heading"
                className="mt-5 font-display text-[1.75rem] min-[375px]:text-[2rem] sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#172033] break-words"
              >
                Architectural Concepts,{" "}
                <span className="text-[#153B70]">2D Plans</span> &amp;{" "}
                <span className="text-[#E97824]">3D Elevations</span>
              </h1>

              <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#64748B]">
                Explore sample residential architecture, commercial facades,
                building elevations, and interior design concepts. All visuals
                below are temporary sample concepts centralized for easy
                replacement with completed project photography.
              </p>
            </SlideUp>

            <ImageReveal className="min-w-0 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_20px_50px_rgba(21,59,112,0.1)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/arch-residential.jpg"
                    alt="Sample contemporary residential architectural exterior"
                    fill
                    preload={true}
                    loading="eager"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* B & C. Project Categories & Featured Sample Grid */}
      <section
        aria-labelledby="arch-gallery-heading"
        className="overflow-x-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <SlideUp className="min-w-0">
              <h2
                id="arch-gallery-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold text-[#172033]"
              >
                Featured Design Concepts
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                Filter by architectural discipline or select any card to preview
                in full-screen lightbox.
              </p>
            </SlideUp>

            {/* Category Filter Pills */}
            <SlideUp delay={0.14} className="flex flex-wrap gap-2">
              <div
                role="group"
                aria-label="Filter architecture concepts by category"
                className="flex flex-wrap gap-2"
              >
                {ARCHITECTURE_CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isSelected}
                      className={`min-h-10 rounded-full px-3.5 py-2 sm:px-4 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] ${
                        isSelected
                          ? "bg-[#153B70] text-white shadow-xs"
                          : "border border-[#E2E8F0] bg-white text-[#172033] hover:border-[#2185C5] hover:text-[#153B70]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </SlideUp>
          </div>

          {/* Responsive Project Gallery Grid */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout={!reduced ? "position" : false}
                  exit={reduced ? undefined : { opacity: 0, y: 12 }}
                  className="h-full min-w-0"
                >
                  <ScrollReveal
                    preset="card"
                    delay={(index % 3) * 0.14}
                    className="h-full"
                  >
                    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_10px_28px_rgba(21,59,112,0.05)]">
                      <button
                        type="button"
                        onClick={() => setLightboxItem(project)}
                        className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#E2E8F0] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E97824]"
                        aria-label={`Preview ${project.label}: ${project.focus}`}
                      >
                        <Image
                          src={project.image}
                          alt={project.alt}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/92 px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#153B70] backdrop-blur-xs">
                          {project.category}
                        </span>
                        <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#153B70]/85 text-white opacity-90 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E97824]">
                              {project.label}
                            </span>
                            <span className="rounded-full bg-[#92236F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#92236F]">
                              Sample Image
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-[#172033]">
                            {project.focus}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* E. Contact CTA */}
      <section
        aria-labelledby="arch-cta-heading"
        className="border-t border-[#E2E8F0] bg-white py-14 sm:py-20"
      >
        <SectionReveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="arch-cta-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033]"
          >
            Commission Custom 2D Plans or 3D Elevations
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#64748B]">
            Share your plot dimensions, functional priorities, and architectural
            preferences with Prime Pro Builder to initiate your custom building
            design.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-colors hover:bg-[#D16617]"
            >
              <span>Request Architectural Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </SectionReveal>
      </section>

      {lightboxNode}
    </div>
  );
}
