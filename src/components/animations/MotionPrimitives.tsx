"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

export const PRIME_EASE = [0.22, 1, 0.36, 1] as const;

export const TIMING = {
  section: 1.1,
  text: 1.0,
  image: 1.3,
  card: 1.0,
  stagger: 0.14,
} as const;

export const DEFAULT_VIEWPORT = {
  once: false,
  amount: 0.2,
} as const;

export type RevealPreset =
  | "section"
  | "text"
  | "image"
  | "card"
  | "slideLeft"
  | "slideRight"
  | "fade";

const PRESET_VARIANTS: Record<RevealPreset, Variants> = {
  section: {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: TIMING.section, ease: PRIME_EASE },
    },
  },
  text: {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: TIMING.text, ease: PRIME_EASE },
    },
  },
  image: {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: TIMING.image, ease: PRIME_EASE },
    },
  },
  card: {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: TIMING.card, ease: PRIME_EASE },
    },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: TIMING.text, ease: PRIME_EASE },
    },
  },
  slideRight: {
    hidden: { opacity: 0, x: 36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: TIMING.text, ease: PRIME_EASE },
    },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: TIMING.text, ease: PRIME_EASE },
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: TIMING.stagger,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = PRESET_VARIANTS.card;

interface ScrollRevealProps {
  children: ReactNode;
  preset?: RevealPreset;
  className?: string;
  delay?: number;
  amount?: number;
}

/**
 * Repeatable viewport-driven reveal using useInView + useAnimationControls.
 * Hysteresis check prevents edge flicker: starts animation once `amount` enters,
 * and resets to hidden only after the element fully exits the viewport.
 */
export function ScrollReveal({
  children,
  preset = "text",
  className,
  delay = 0,
  amount = DEFAULT_VIEWPORT.amount,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduced = useReducedMotion();

  const isEntering = useInView(ref, { once: false, amount });
  const isStillInViewport = useInView(ref, {
    once: false,
    margin: "32px 0px 32px 0px",
  });

  useEffect(() => {
    if (reduced) {
      controls.set("visible");
      return;
    }

    if (isEntering) {
      controls.start("visible");
    } else if (!isStillInViewport) {
      controls.set("hidden");
    }
  }, [controls, isEntering, isStillInViewport, reduced]);

  const baseVariant = PRESET_VARIANTS[preset];
  const variants: Variants = delay
    ? {
        hidden: baseVariant.hidden,
        visible: {
          ...baseVariant.visible,
          transition: {
            ...(typeof baseVariant.visible === "object" &&
            "transition" in baseVariant.visible
              ? baseVariant.visible.transition
              : {}),
            delay,
          },
        },
      }
    : baseVariant;

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial={reduced ? "visible" : "hidden"}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  amount?: number;
}

/**
 * Single-observer stagger container using useInView + useAnimationControls.
 * Animates child StaggerItem elements cleanly with 0.14s stagger on enter,
 * and resets to hidden once the container fully exits the viewport.
 */
export function StaggerReveal({
  children,
  className,
  amount = 0.12,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduced = useReducedMotion();

  const isEntering = useInView(ref, { once: false, amount });
  const isStillInViewport = useInView(ref, {
    once: false,
    margin: "32px 0px 32px 0px",
  });

  useEffect(() => {
    if (reduced) {
      controls.set("visible");
      return;
    }

    if (isEntering) {
      controls.start("visible");
    } else if (!isStillInViewport) {
      controls.set("hidden");
    }
  }, [controls, isEntering, isStillInViewport, reduced]);

  return (
    <motion.div
      ref={ref}
      variants={staggerContainerVariants}
      initial={reduced ? "visible" : "hidden"}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  preset = "card",
}: {
  children: ReactNode;
  className?: string;
  preset?: RevealPreset;
}) {
  return (
    <motion.div variants={PRESET_VARIANTS[preset]} className={className}>
      {children}
    </motion.div>
  );
}

interface MotionBoxProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}

export function FadeIn({ children, className, delay, amount }: MotionBoxProps) {
  return (
    <ScrollReveal
      preset="fade"
      className={className}
      delay={delay}
      amount={amount}
    >
      {children}
    </ScrollReveal>
  );
}

export function SlideUp({ children, className, delay, amount }: MotionBoxProps) {
  return (
    <ScrollReveal
      preset="text"
      className={className}
      delay={delay}
      amount={amount}
    >
      {children}
    </ScrollReveal>
  );
}

interface SlideInProps extends MotionBoxProps {
  direction?: "left" | "right";
}

export function SlideIn({
  children,
  className,
  direction = "left",
  delay,
  amount,
}: SlideInProps) {
  return (
    <ScrollReveal
      preset={direction === "right" ? "slideRight" : "slideLeft"}
      className={className}
      delay={delay}
      amount={amount}
    >
      {children}
    </ScrollReveal>
  );
}

export function ImageReveal({
  children,
  className,
  delay,
  amount,
}: MotionBoxProps) {
  return (
    <ScrollReveal
      preset="image"
      className={className}
      delay={delay}
      amount={amount}
    >
      {children}
    </ScrollReveal>
  );
}

export function SectionReveal({
  children,
  className,
  delay,
  amount,
}: MotionBoxProps) {
  return (
    <ScrollReveal
      preset="section"
      className={className}
      delay={delay}
      amount={amount}
    >
      {children}
    </ScrollReveal>
  );
}

export { StaggerReveal as StaggerContainer };
export const fadeUpVariants = PRESET_VARIANTS.card;
