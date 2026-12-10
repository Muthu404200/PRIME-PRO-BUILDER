"use client";

import { useEffect, useState } from "react";
import { useGSAPContext } from "@/components/animations/GSAPProvider";

let hasCompletedLoaderInSession = false;

interface BuildingLoaderProps {
  onComplete?: () => void;
}

export default function BuildingLoader({ onComplete }: BuildingLoaderProps) {
  const { markLoaderComplete, prefersReducedMotion } = useGSAPContext();
  const [phase, setPhase] = useState<
    "constructing" | "complete" | "exiting" | "hidden"
  >(() => (hasCompletedLoaderInSession ? "hidden" : "constructing"));

  useEffect(() => {
    if (prefersReducedMotion || hasCompletedLoaderInSession) {
      hasCompletedLoaderInSession = true;
      markLoaderComplete();
      onComplete?.();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const completeTimer = window.setTimeout(() => {
      setPhase("complete");
    }, 1300);

    const exitTimer = window.setTimeout(() => {
      hasCompletedLoaderInSession = true;
      setPhase("exiting");
      document.body.style.overflow = previousOverflow;
      markLoaderComplete();
      onComplete?.();
    }, 1620);

    const unmountTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 2200);

    return () => {
      window.clearTimeout(completeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [markLoaderComplete, onComplete, prefersReducedMotion]);

  if (prefersReducedMotion || phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`ppb-loader ${phase === "exiting" ? "is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Prime Pro Builder"
      aria-hidden={phase === "exiting"}
    >
      <div className="ppb-loader__stage" aria-hidden="true">
        <div className="ppb-loader__structure">
          <div className="ppb-loader__foundation" />
          <div className="ppb-loader__wall-left" />
          <div className="ppb-loader__wall-right" />
          <div className="ppb-loader__core" />
          <div className="ppb-loader__roof-left" />
          <div className="ppb-loader__roof-right" />
          <div className="ppb-loader__ridge" />
        </div>
      </div>

      <div className="flex flex-col items-center text-center px-6">
        <div className="flex items-center gap-1.5 font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] uppercase">
          <span className="text-[#153B70]">PRIME</span>
          <span className="text-[#E97824]">PRO</span>
        </div>
        <span className="text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#92236F] mt-0.5">
          BUILDER
        </span>

        <div className="ppb-loader__progress-track" aria-hidden="true">
          <div className="ppb-loader__progress-fill" />
        </div>

        <p className="mt-3 text-xs font-medium tracking-[0.16em] uppercase text-[#64748B] transition-colors duration-300">
          {phase === "complete" || phase === "exiting" ? (
            <span className="text-[#153B70] font-semibold">
              Structure Ready
            </span>
          ) : (
            "Constructing Blueprint..."
          )}
        </p>
      </div>
    </div>
  );
}
