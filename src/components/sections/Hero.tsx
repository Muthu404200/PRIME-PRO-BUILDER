"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useGSAPContext } from "@/components/animations/GSAPProvider";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const BRAND_LETTERS = Array.from("PRIME PRO BUILDER");

interface HeadingWord {
  text: string;
  variant: "default" | "navy" | "integrity";
}

const HEADING_WORDS: HeadingWord[] = [
  { text: "Building", variant: "default" },
  { text: "With", variant: "default" },
  { text: "Precision,", variant: "navy" },
  { text: "Engineering", variant: "navy" },
  { text: "With", variant: "default" },
  { text: "Integrity.", variant: "integrity" },
];

const brandContainerVariants: Variants = {
  hidden: {
    opacity: 0,
    letterSpacing: "0.28em",
  },
  visible: {
    opacity: 1,
    letterSpacing: "0.2em",
    transition: {
      duration: 0.75,
      ease: HERO_EASE,
      staggerChildren: 0.028,
      delayChildren: 0.04,
    },
  },
};

const brandLetterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: HERO_EASE,
    },
  },
};

const headingContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.24,
    },
  },
};

const headingWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: HERO_EASE,
    },
  },
};

const descriptionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.68,
      delay: 0.56,
      ease: HERO_EASE,
    },
  },
};

const ctaContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.68,
    },
  },
};

const ctaItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: HERO_EASE,
    },
  },
};

const heroImageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.965,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      delay: 0.62,
      ease: HERO_EASE,
    },
  },
};

export default function Hero() {
  const reducedMotionHook = useReducedMotion();
  const { loaderComplete, prefersReducedMotion } = useGSAPContext();
  const skipMotion = Boolean(reducedMotionHook || prefersReducedMotion);

  const heroAnimateState = skipMotion || loaderComplete ? "visible" : "hidden";

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white bg-architectural-grid pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural color washes matching the existing brand palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(33,133,197,0.09)_0%,rgba(255,255,255,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(233,120,36,0.07)_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header Stack */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Top-Center Animated Brand Name */}
          <motion.div
            variants={brandContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            aria-label="PRIME PRO BUILDER"
            className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 sm:gap-3 sm:px-5 sm:py-2"
          >
            <span
              className="hidden h-px w-4 bg-[#E97824] sm:inline-block"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="font-display text-[11px] font-extrabold text-[#153B70] uppercase sm:text-xs md:text-[13px]"
            >
              {BRAND_LETTERS.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  variants={brandLetterVariants}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
            <span
              className="hidden h-px w-4 bg-[#E97824] sm:inline-block"
              aria-hidden="true"
            />
          </motion.div>

          {/* Hero Heading with Word-by-Word Reveal & CSS clamp() */}
          <motion.h1
            id="hero-heading"
            variants={headingContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            style={{ fontSize: "clamp(1.875rem, 3.6vw + 1.05rem, 4rem)" }}
            className="mt-5 font-display font-extrabold leading-[1.1] tracking-[-0.025em] text-[#172033] sm:mt-6"
          >
            {HEADING_WORDS.map((word, index) => {
              const isLast = index === HEADING_WORDS.length - 1;

              if (word.variant === "integrity") {
                return (
                  <motion.span
                    key={word.text}
                    variants={headingWordVariants}
                    className="inline-block"
                  >
                    <span className="relative inline-block text-[#2185C5]">
                      Integrity
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-[3.5px] w-full rounded-full bg-[#E97824] sm:h-[4px]"
                      />
                    </span>
                    <span className="text-[#E97824]">.</span>
                  </motion.span>
                );
              }

              return (
                <span key={`${word.text}-${index}`}>
                  <motion.span
                    variants={headingWordVariants}
                    className={`inline-block ${
                      word.variant === "navy"
                        ? "text-[#153B70]"
                        : "text-[#172033]"
                    }`}
                  >
                    {word.text}
                  </motion.span>
                  {!isLast && " "}
                </span>
              );
            })}
          </motion.h1>

          {/* Hero Description */}
          <motion.p
            variants={descriptionVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:mt-6 sm:text-base md:text-lg"
          >
            Prime Pro Builder delivers residential and commercial construction
            grounded in structural discipline, clear project coordination, and
            lasting architectural craftsmanship.
          </motion.p>

          {/* Primary & Secondary Call-to-Action Buttons */}
          <motion.div
            id="hero-cta"
            variants={ctaContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={heroAnimateState}
            className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.div
              variants={ctaItemVariants}
              whileHover={skipMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={skipMotion ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/architecture"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#E97824] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-colors duration-200 hover:bg-[#D16617] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70] sm:w-auto sm:text-base"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              variants={ctaItemVariants}
              whileHover={skipMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={skipMotion ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#153B70]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#153B70] transition-colors duration-200 hover:border-[#153B70] hover:bg-[#F7F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] sm:w-auto sm:text-base"
              >
                <span>Get In Touch</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Lower Hero Area: Static Modern Indian Villa Architectural Visual */}
        <motion.div
          id="hero-showcase"
          variants={heroImageVariants}
          initial={skipMotion ? "visible" : "hidden"}
          animate={heroAnimateState}
          className="mx-auto mt-10 max-w-4xl sm:mt-12 lg:mt-14 lg:max-w-5xl xl:max-w-6xl"
        >
          <div className="relative">
            {/* Architectural corner framing accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-8 w-8 rounded-tl-md border-t-[3px] border-l-[3px] border-[#153B70] sm:-top-3 sm:-left-3 sm:h-10 sm:w-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 h-8 w-8 rounded-br-md border-r-[3px] border-b-[3px] border-[#E97824] sm:-right-3 sm:-bottom-3 sm:h-10 sm:w-10"
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_24px_60px_rgba(21,59,112,0.12)]">
              <div className="overflow-hidden bg-[#F7F8FA]">
                <Image
                  src="/images/hero-indian-villa.webp"
                  alt="Modern contemporary G+2 Indian luxury villa designed and built with cantilevered glass balconies, teak wood louvers, stone cladding, compound wall with entrance gate, and tropical landscaping"
                  width={1344}
                  height={756}
                  preload
                  sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) min(896px, calc(100vw - 3rem)), (max-width: 1280px) 1024px, 1152px"
                  className="block h-auto w-full object-contain"
                />
              </div>

              {/* Clean Architectural Spec Footer Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-4 py-3.5 sm:px-6 sm:py-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#153B70] uppercase">
                    Residential &amp; Commercial Execution
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] sm:text-sm">
                    Custom Villas &bull; Contemporary Elevations &bull; Turnkey Construction
                  </p>
                </div>

                {/* Minimalist 3-bar motif echoing the Prime Pro Builder logo */}
                <div
                  className="flex shrink-0 items-end gap-1"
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
    </section>
  );
}
