"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { ARCHITECTURE_SAMPLE_PROJECTS } from "@/data/architecture-projects";

export default function HomeFeaturedProjects() {
  const featured = ARCHITECTURE_SAMPLE_PROJECTS;

  return (
    <section
      id="featured-architecture"
      aria-labelledby="featured-arch-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SlideUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#2185C5]"
                aria-hidden="true"
              />
              <span>Architecture &amp; Elevation Concepts</span>
            </div>

            <h2
              id="featured-arch-heading"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
            >
              Featured{" "}
              <span className="text-[#153B70]">Architecture</span>{" "}
              <span className="text-[#E97824]">Previews</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#64748B]">
              Temporary sample residential and commercial architectural concepts
              illustrating spatial planning, 3D elevations, and modern design
              direction.
            </p>
          </SlideUp>

          <SlideUp delay={0.14}>
            <Link
              href="/architecture"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#153B70] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2B54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
            >
              <span>Explore Architecture</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SlideUp>
        </div>

        <StaggerReveal
          amount={0.08}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <Link
                href="/architecture"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_10px_28px_rgba(21,59,112,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2185C5]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#153B70] backdrop-blur-xs">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E97824]">
                        {project.label}
                      </span>
                      <span className="rounded-full bg-[#92236F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#92236F]">
                        Sample Concept
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#172033]">
                      {project.focus}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
