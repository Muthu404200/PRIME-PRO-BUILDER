"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

export function registerGSAP() {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);
  isRegistered = true;
}

export { gsap, ScrollTrigger, ScrollSmoother, useGSAP };
