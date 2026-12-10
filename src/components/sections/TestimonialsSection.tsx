"use client";

import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { TESTIMONIALS_CONTENT } from "@/data/site-sections";

function FiveStarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          className={`h-4 w-4 ${
            index < rating ? "text-[#E97824]" : "text-[#E2E8F0]"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white bg-architectural-grid py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
            <span
              className="h-2 w-2 rounded-full bg-[#92236F]"
              aria-hidden="true"
            />
            <span>{TESTIMONIALS_CONTENT.eyebrow}</span>
          </div>

          <h2
            id="testimonials-heading"
            className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
          >
            {TESTIMONIALS_CONTENT.headingPrefix}{" "}
            <span className="text-[#153B70]">
              {TESTIMONIALS_CONTENT.headingHighlight}
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]">
            {TESTIMONIALS_CONTENT.subtitle}
          </p>
        </SlideUp>

        <StaggerReveal
          amount={0.1}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS_CONTENT.items.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] p-6 sm:p-7 transition-all duration-200 hover:border-[#2185C5]/40 hover:bg-white hover:shadow-[0_16px_40px_rgba(21,59,112,0.08)]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <FiveStarRating rating={item.rating} />
                    {item.isPlaceholder && (
                      <span className="rounded-full bg-[#92236F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#92236F]">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#172033]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#E2E8F0] pt-5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#153B70] font-display text-sm font-bold text-white"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#172033]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#64748B]">
                      {item.role}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#2185C5]">
                      {item.projectType}
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
