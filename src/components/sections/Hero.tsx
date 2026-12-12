"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  Home,
  Landmark,
  Layers,
} from "lucide-react";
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

const HERO_SERVICES = [
  {
    label: "Residential Construction",
    icon: Home,
    accentClass: "bg-[#153B70]/8 text-[#153B70]",
  },
  {
    label: "Commercial Construction",
    icon: Building2,
    accentClass: "bg-[#2185C5]/10 text-[#2185C5]",
  },
  {
    label: "Architectural Design",
    icon: Compass,
    accentClass: "bg-[#E97824]/10 text-[#E97824]",
  },
  {
    label: "3D Elevation & 2D Plans",
    icon: Layers,
    accentClass: "bg-[#2185C5]/10 text-[#2185C5]",
  },
  {
    label: "Land & Properties",
    icon: Landmark,
    accentClass: "bg-[#153B70]/8 text-[#153B70]",
  },
] as const;

const eyebrowVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: HERO_EASE,
    },
  },
};

const brandContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.026,
      delayChildren: 0.08,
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
      duration: 0.48,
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
    y: 20,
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
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.68,
      delay: 0.52,
      ease: HERO_EASE,
    },
  },
};

const servicesContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.64,
    },
  },
};

const serviceItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.54,
      ease: HERO_EASE,
    },
  },
};

const ctaContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.88,
    },
  },
};

const ctaItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: HERO_EASE,
    },
  },
};

const heroImageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.95,
      delay: 0.32,
      ease: HERO_EASE,
    },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const controls = useAnimationControls();
  const reducedMotionHook = useReducedMotion();
  const { loaderComplete, prefersReducedMotion } = useGSAPContext();
  const skipMotion = Boolean(reducedMotionHook || prefersReducedMotion);

  const isEntering = useInView(sectionRef, { once: false, amount: 0.12 });
  const isStillInViewport = useInView(sectionRef, {
    once: false,
    margin: "40px 0px 40px 0px",
  });

  useEffect(() => {
    if (skipMotion) {
      controls.set("visible");
      return;
    }

    if (!loaderComplete) {
      controls.set("hidden");
      return;
    }

    if (isEntering) {
      controls.start("visible");
    } else if (!isStillInViewport) {
      controls.set("hidden");
    }
  }, [controls, isEntering, isStillInViewport, loaderComplete, skipMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-x-clip border-b border-[#E2E8F0] bg-white bg-architectural-grid pt-20 pb-0 sm:pt-24 md:pt-32 lg:pt-[118px] lg:pb-12 xl:pt-[130px] xl:pb-16"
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

      {/* Unified Left Content Track (40–45% on desktop) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl lg:w-[44%] lg:max-w-none xl:w-[43%]">
          {/* Eyebrow */}
          <motion.div
            variants={eyebrowVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            className="flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="h-0.5 w-6 rounded-full bg-[#E97824]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.2em] text-[#2185C5] uppercase sm:text-xs">
              YOUR VISION. OUR EXPERTISE.
            </p>
          </motion.div>

          {/* Company Name with Staggered Letter Reveal */}
          <motion.div
            variants={brandContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            aria-label="PRIME PRO BUILDER"
            className="mt-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#153B70] uppercase sm:mt-3.5 sm:text-sm sm:tracking-[0.22em]"
          >
            <span aria-hidden="true">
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
          </motion.div>

          {/* Main Heading with Word-by-Word Reveal */}
          <motion.h1
            id="hero-heading"
            variants={headingContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            style={{ fontSize: "clamp(1.65rem, 2.2vw + 1.05rem, 3.15rem)" }}
            className="mt-3.5 font-display font-extrabold leading-[1.12] tracking-[-0.025em] text-[#172033] sm:mt-4"
          >
            {HEADING_WORDS.map((word, index) => {
              const isLast = index === HEADING_WORDS.length - 1;

              if (word.variant === "integrity") {
                return (
                  <motion.span
                    key={word.text}
                    variants={headingWordVariants}
                    className="inline-block whitespace-nowrap"
                  >
                    <span className="relative inline-block text-[#2185C5]">
                      Integrity
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#E97824] sm:h-[3.5px]"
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
                    className={`inline-block whitespace-nowrap ${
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

          {/* Description */}
          <motion.p
            variants={descriptionVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[#64748B] sm:mt-5 sm:text-base lg:text-[15px] xl:text-base"
          >
            Prime Pro Builder delivers residential and commercial construction
            grounded in structural discipline, clear project coordination, and
            lasting architectural craftsmanship.
          </motion.p>

          {/* Services List with Staggered Icon & Text Reveal (No Boxes or Cards) */}
          <motion.ul
            aria-label="Core Services"
            variants={servicesContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            className="mt-5 grid grid-cols-1 gap-x-5 gap-y-2.5 min-[440px]:grid-cols-2 sm:mt-6 sm:gap-y-3"
          >
            {HERO_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.li
                  key={service.label}
                  variants={serviceItemVariants}
                  className="flex items-center gap-2.5"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${service.accentClass}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#172033] sm:text-[13px] xl:text-sm">
                    {service.label}
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Primary & Secondary CTA Buttons */}
          <motion.div
            id="hero-cta"
            variants={ctaContainerVariants}
            initial={skipMotion ? "visible" : "hidden"}
            animate={controls}
            className="mt-6 flex w-full flex-col items-stretch gap-3 min-[440px]:w-auto min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:items-center sm:mt-7 sm:gap-4"
          >
            <motion.div
              variants={ctaItemVariants}
              whileHover={skipMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={skipMotion ? undefined : { scale: 0.98 }}
              className="w-full min-[440px]:w-auto"
            >
              <Link
                href="/architecture"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#E97824] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(233,120,36,0.24)] transition-colors duration-200 hover:bg-[#D16617] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B70] min-[440px]:w-auto sm:px-7 sm:text-[15px]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={ctaItemVariants}
              whileHover={skipMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={skipMotion ? undefined : { scale: 0.98 }}
              className="w-full min-[440px]:w-auto"
            >
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#153B70]/25 bg-white px-6 py-3 text-sm font-semibold text-[#153B70] transition-colors duration-200 hover:border-[#153B70] hover:bg-[#F7F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] min-[440px]:w-auto sm:px-7 sm:text-[15px]"
              >
                <span>Get In Touch</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Right Architectural House Visual (55–60% on desktop, bottom full-width on mobile/tablet) */}
      <motion.div
        id="hero-showcase"
        variants={heroImageVariants}
        initial={skipMotion ? "visible" : "hidden"}
        animate={controls}
        className="relative mt-8 aspect-[16/10] w-full sm:mt-10 sm:aspect-[16/9] lg:absolute lg:top-[92px] lg:right-0 lg:bottom-0 lg:mt-0 lg:aspect-auto lg:w-[58%] xl:w-[57%] 2xl:w-[min(56%,calc(50vw+40px))]"
      >
        {/* Top soft sky dissolve so image blends seamlessly into the hero canvas */}
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 6%, black 16%, black 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 6%, black 16%, black 100%)",
          }}
        >
          {/* Left-edge soft dissolve on desktop (no card/border, unified composition) */}
          <div className="relative h-full w-full lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.55)_9%,black_20%,black_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.55)_9%,black_20%,black_100%)]">
            <Image
              src="/images/hero-indian-villa.webp"
              alt="Modern contemporary G+2 Indian luxury house featuring glass-railed balconies, timber louvers, natural stone cladding, large windows, compound wall with entrance gate, and tropical landscaping"
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-[52%_bottom]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
