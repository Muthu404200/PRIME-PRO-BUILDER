"use client";

import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import * as THREE from "three";
import { useGSAPContext } from "@/components/animations/GSAPProvider";
import HouseControls, {
  CAMERA_PRESETS,
  type ViewportTier,
} from "@/components/3d/HouseControls";
import HouseFallback from "@/components/3d/HouseFallback";
import HouseLighting from "@/components/3d/HouseLighting";
import HouseLoader from "@/components/3d/HouseLoader";
import HouseModel from "@/components/3d/HouseModel";

interface ModelErrorBoundaryProps {
  children: ReactNode;
  onError: () => void;
}

interface ModelErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  ModelErrorBoundaryProps,
  ModelErrorBoundaryState
> {
  state: ModelErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModelErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function getViewportTier(width: number): ViewportTier {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function ProgressBridge({
  onProgress,
}: {
  onProgress: (progress: number) => void;
}) {
  const { progress } = useProgress();
  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);
  return null;
}

export default function HouseScene() {
  const { prefersReducedMotion } = useGSAPContext();
  const containerRef = useRef<HTMLDivElement>(null);

  const [viewportTier, setViewportTier] = useState<ViewportTier>(() =>
    typeof window !== "undefined" ? getViewportTier(window.innerWidth) : "desktop"
  );
  const [webglSupported, setWebglSupported] = useState<boolean>(() =>
    checkWebGLSupport()
  );
  const [hasLoadError, setHasLoadError] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setViewportTier(getViewportTier(window.innerWidth));
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Pause rendering when 3D scene scrolls offscreen or browser tab is hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleModelReady = useCallback(() => {
    setModelReady(true);
  }, []);

  const handleLoadError = useCallback(() => {
    setHasLoadError(true);
  }, []);

  if (!webglSupported || hasLoadError) {
    return (
      <HouseFallback
        reason={hasLoadError ? "load-error" : "webgl-unsupported"}
      />
    );
  }

  const isMobile = viewportTier === "mobile";
  const initialPreset = CAMERA_PRESETS[viewportTier];
  const shouldRenderFrames =
    isVisible && isDocumentVisible && (!prefersReducedMotion || !modelReady);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none touch-pan-y bg-gradient-to-b from-[#F7F8FA] via-[#FFFFFF] to-[#EEF3F9]"
    >
      {/* Subtle architectural blueprint grid behind transparent canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-75"
      />

      {!modelReady && <HouseLoader progress={loadProgress} />}

      <ModelErrorBoundary onError={handleLoadError}>
        <Canvas
          shadows="soft"
          frameloop={shouldRenderFrames ? "always" : "demand"}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{
            position: initialPreset.position,
            fov: initialPreset.fov,
            near: 0.1,
            far: 60,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            const handleContextLost = (event: Event) => {
              event.preventDefault();
              setWebglSupported(false);
            };
            gl.domElement.addEventListener("webglcontextlost", handleContextLost, {
              once: true,
            });
          }}
          style={{ touchAction: "pan-y" }}
          className="h-full w-full"
          aria-label="3D architectural building showcase for Prime Pro Builder"
        >
          <ProgressBridge onProgress={setLoadProgress} />
          <HouseLighting enableShadows={!isMobile} />

          <Suspense fallback={null}>
            <HouseModel
              prefersReducedMotion={prefersReducedMotion}
              onReady={handleModelReady}
            />
          </Suspense>

          <HouseControls viewportTier={viewportTier} />
        </Canvas>
      </ModelErrorBoundary>

      {/* Top-left subtle 3D badge */}
      <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-[#153B70]/15 bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#153B70] shadow-xs backdrop-blur-sm">
        <span
          className="h-2 w-2 rounded-full bg-[#E97824]"
          aria-hidden="true"
        />
        <span>3D Architectural Model</span>
      </div>
    </div>
  );
}
