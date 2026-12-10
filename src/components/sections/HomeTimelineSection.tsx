"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  PRIME_EASE,
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { WORKING_PROCESS_STEPS } from "@/data/site-config";

export default function HomeTimelineSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const trackControls = useAnimationControls();
  const reduced = useReducedMotion();

  const trackInView = useInView(trackRef, { once: false, amount: 0.2 });
  const trackStillOnScreen = useInView(trackRef, {
    once: false,
    margin: "32px 0px 32px 0px",
  });

  useEffect(() => {
    if (reduced) {
      trackControls.set({ scaleX: 1 });
      return;
    }

    if (trackInView) {
      trackControls.start({
        scaleX: 1,
        transition: { duration: 1.0, ease: PRIME_EASE },
      });
    } else if (!trackStillOnScreen) {
      trackControls.set({ scaleX: 0 });
    }
  }, [reduced, trackControls, trackInView, trackStillOnScreen]);

  return (
    <section
      id="working-process"
      aria-labelledby="timeline-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
            <span
              className="h-2 w-2 rounded-full bg-[#E97824]"
              aria-hidden="true"
            />
            <span>Working Process</span>
          </div>

          <h2
            id="timeline-heading"
            className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
          >
            From Consultation to{" "}
            <span className="text-[#153B70]">Project Handover</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            A structured six-stage workflow guiding every architecture and
            construction engagement clearly from first discussion to completion.
          </p>
        </SlideUp>

        {/* Responsive Timeline: Vertical connected line on mobile/tablet, horizontal connected grid on desktop */}
        <div ref={trackRef} className="relative mt-14">
          {/* Desktop Horizontal Connector Track */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={trackControls}
            style={{ originX: 0 }}
            className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-[3px] rounded-full bg-gradient-to-r from-[#153B70] via-[#2185C5] to-[#E97824]"
          />

          {/* Mobile/Tablet Vertical Connector Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-gradient-to-b from-[#153B70] via-[#2185C5] to-[#E97824]"
          />

          <StaggerReveal amount={0.1}>
            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-6 lg:gap-4">
              {WORKING_PROCESS_STEPS.map((item, idx) => (
                <StaggerItem key={item.step} className="h-full">
                  <li className="relative h-full pl-16 lg:pl-0 lg:pt-0">
                    {/* Step Node */}
                    <div className="absolute top-1 left-0 lg:relative lg:top-0 lg:mx-auto flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#F7F8FA] bg-[#153B70] font-display text-sm font-extrabold text-white shadow-sm">
                      <span
                        className={
                          idx === WORKING_PROCESS_STEPS.length - 1
                            ? "text-[#E97824]"
                            : ""
                        }
                      >
                        {item.step}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 lg:mt-5 lg:h-[calc(100%-4.25rem)] transition-colors hover:border-[#2185C5]/45">
                      <h3 className="font-display text-base font-bold text-[#172033]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </StaggerItem>
              ))}
            </ol>
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
