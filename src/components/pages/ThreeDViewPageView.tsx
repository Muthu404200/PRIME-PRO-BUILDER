"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Box, RotateCw } from "lucide-react";
import { SlideUp } from "@/components/animations/MotionPrimitives";
import HouseLoader from "@/components/3d/HouseLoader";

const HouseScene = dynamic(() => import("@/components/3d/HouseScene"), {
  ssr: false,
  loading: () => (
    <div className="relative h-full w-full bg-[#F7F8FA]">
      <HouseLoader progress={25} />
    </div>
  ),
});

export default function ThreeDViewPageView() {
  return (
    <div className="overflow-x-hidden">
      <section
        aria-labelledby="three-d-heading"
        className="border-b border-[#E2E8F0] bg-white bg-architectural-grid pt-24 pb-12 sm:pt-30 sm:pb-14 lg:pt-36"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SlideUp className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-3.5 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <Box className="h-3.5 w-3.5 text-[#E97824]" aria-hidden="true" />
              <span>Interactive 3D Architecture</span>
            </div>

            <h1
              id="three-d-heading"
              className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#172033]"
            >
              Interactive <span className="text-[#153B70]">3D Building</span>{" "}
              <span className="text-[#E97824]">Showcase</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-[#64748B]">
              Rotate and inspect our 3D residential elevation model to review
              architectural proportions, massing, and facade depth before
              commissioning your custom 2D plans and 3D elevation in Chennai.
            </p>
          </SlideUp>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(21,59,112,0.08)]">
            <div className="relative h-[420px] sm:h-[520px] lg:h-[620px] w-full">
              <HouseScene />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#64748B]">
                <RotateCw
                  className="h-4 w-4 shrink-0 text-[#2185C5]"
                  aria-hidden="true"
                />
                <span>
                  Drag to orbit around the building model or pinch/scroll to
                  zoom.
                </span>
              </div>

              <Link
                href="/contact"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#E97824] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D16617] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70]"
              >
                <span>Request 3D Elevation Design</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
