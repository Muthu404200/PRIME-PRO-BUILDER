"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { HOME_AEO_FAQ } from "@/data/site-config";

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SlideUp className="text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
            <span
              className="h-2 w-2 rounded-full bg-[#92236F]"
              aria-hidden="true"
            />
            <span>Common Questions</span>
          </div>
          <h2
            id="faq-heading"
            className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
          >
            Frequently Asked{" "}
            <span className="text-[#153B70]">Questions</span>
          </h2>
        </SlideUp>

        <StaggerReveal amount={0.1} className="mt-10 space-y-3">
          {HOME_AEO_FAQ.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem key={item.question}>
                <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] transition-colors hover:border-[#2185C5]/40">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-base font-bold text-[#172033] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E97824]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#153B70] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#E97824]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          reduced ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#E2E8F0] bg-white px-5 py-4 text-sm sm:text-base leading-relaxed text-[#64748B]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
