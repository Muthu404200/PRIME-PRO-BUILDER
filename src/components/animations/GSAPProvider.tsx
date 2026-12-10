"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { gsap, registerGSAP, ScrollSmoother, ScrollTrigger, useGSAP } from "@/lib/gsap";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

interface GSAPContextValue {
  loaderComplete: boolean;
  prefersReducedMotion: boolean;
  markLoaderComplete: () => void;
  scrollToTarget: (target: string | number) => void;
}

const GSAPContext = createContext<GSAPContextValue>({
  loaderComplete: false,
  prefersReducedMotion: false,
  markLoaderComplete: () => {},
  scrollToTarget: () => {},
});

export function useGSAPContext() {
  return useContext(GSAPContext);
}

interface GSAPProviderProps {
  children: ReactNode;
  header?: ReactNode;
  loader?: ReactNode;
}

export default function GSAPProvider({
  children,
  header,
  loader,
}: GSAPProviderProps) {
  const pathname = usePathname();
  const [loaderDoneState, setLoaderDoneState] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const loaderComplete = loaderDoneState || prefersReducedMotion;

  const smootherRef = useRef<ScrollSmoother | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const markLoaderComplete = useCallback(() => {
    setLoaderDoneState(true);
  }, []);

  const scrollToTarget = useCallback((target: string | number) => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(target, true, "top top");
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useGSAP(
    () => {
      registerGSAP();

      if (prefersReducedMotion) {
        smootherRef.current = null;
        return;
      }

      const existing = ScrollSmoother.get();
      if (existing) {
        existing.kill();
      }

      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
        effects: true,
        smoothTouch: 0.1,
        normalizeScroll: false,
      });

      smoother.paused(!loaderComplete);
      smootherRef.current = smoother;

      return () => {
        smoother.kill();
        smootherRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  useEffect(() => {
    const smoother = smootherRef.current ?? ScrollSmoother.get();
    if (smoother) {
      smoother.paused(!loaderComplete);
      if (loaderComplete) {
        ScrollTrigger.refresh();
      }
    }
  }, [loaderComplete]);

  // Reset scroll position and refresh ScrollTrigger on App Router route transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    const smoother = smootherRef.current ?? ScrollSmoother.get();
    if (!window.location.hash) {
      if (smoother) {
        smoother.scrollTop(0);
      } else {
        window.scrollTo(0, 0);
      }
    }
    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(refreshId);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGSAP();
    gsap.defaults({ ease: "power3.out" });
  }, []);

  return (
    <GSAPContext.Provider
      value={{
        loaderComplete,
        prefersReducedMotion,
        markLoaderComplete,
        scrollToTarget,
      }}
    >
      <MotionConfig reducedMotion="user">
        <div ref={rootRef} className="relative min-h-screen w-full">
          {loader}
          {header}
          <div id="smooth-wrapper" className="w-full">
            <div id="smooth-content" className="w-full">
              {children}
            </div>
          </div>
        </div>
      </MotionConfig>
    </GSAPContext.Provider>
  );
}
