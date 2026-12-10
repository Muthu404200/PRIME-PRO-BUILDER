"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ImageReveal,
  SlideUp,
} from "@/components/animations/MotionPrimitives";
import { ABOUT_CONTENT } from "@/data/site-sections";

export default function AboutSection() {
  const [imgSrc, setImgSrc] = useState(ABOUT_CONTENT.image.src);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <ImageReveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 h-10 w-10 border-t-[3px] border-l-[3px] border-[#153B70] rounded-tl-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 sm:-bottom-3 sm:-right-3 h-10 w-10 border-b-[3px] border-r-[3px] border-[#E97824] rounded-br-md"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(21,59,112,0.1)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F8FA]">
                  <Image
                    src={imgSrc}
                    alt={ABOUT_CONTENT.image.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 46vw"
                    onError={() => {
                      if (imgSrc !== ABOUT_CONTENT.image.fallbackSrc) {
                        setImgSrc(ABOUT_CONTENT.image.fallbackSrc);
                      }
                    }}
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] bg-white px-5 py-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#153B70]">
                      Prime Pro Builder
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#64748B]">
                      Engineered Planning &bull; Accountable Construction
                    </p>
                  </div>
                  <span
                    className="inline-flex h-2.5 w-2.5 rounded-full bg-[#E97824]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </ImageReveal>

          <SlideUp className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
              <span
                className="h-2 w-2 rounded-full bg-[#92236F]"
                aria-hidden="true"
              />
              <span>{ABOUT_CONTENT.eyebrow}</span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold leading-[1.15] tracking-[-0.02em] text-[#172033]"
            >
              {ABOUT_CONTENT.headingPrefix}{" "}
              <span className="text-[#153B70]">
                {ABOUT_CONTENT.headingHighlight}
              </span>{" "}
              <span className="text-[#2185C5]">
                {ABOUT_CONTENT.headingSuffix}
              </span>
            </h2>

            <div className="mt-5 space-y-4">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#64748B]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#2185C5]/45"
                >
                  <p
                    className={`font-display text-2xl font-extrabold tracking-tight ${
                      idx % 2 === 0 ? "text-[#153B70]" : "text-[#E97824]"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#172033]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{stat.note}</p>
                </div>
              ))}
            </div>
          </SlideUp>
        </div>
      </div>
    </section>
  );
}
