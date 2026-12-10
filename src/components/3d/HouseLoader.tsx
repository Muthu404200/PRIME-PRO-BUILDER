"use client";

interface HouseLoaderProps {
  progress?: number;
}

export default function HouseLoader({ progress }: HouseLoaderProps) {
  const clampedProgress =
    typeof progress === "number" ? Math.min(100, Math.max(0, Math.round(progress))) : null;

  return (
    <div
      className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F7F8FA]/95 backdrop-blur-xs px-6 text-center"
      role="status"
      aria-live="polite"
      aria-label="Loading interactive 3D building model"
    >
      {/* Subtle architectural blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
      />

      <div className="relative flex flex-col items-center">
        {/* Minimalist wireframe tower loader echoing Prime Pro Builder palette */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[#153B70]/15 border-t-[#E97824] border-r-[#2185C5] animate-spin"
          />
          <svg
            className="h-7 w-7 text-[#153B70]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 21h18" />
            <path d="M5 21V7l7-4 7 4v14" />
            <path d="M9 21v-6h6v6" />
            <path d="M9 10h1" />
            <path d="M14 10h1" />
          </svg>
        </div>

        <p className="mt-4 font-display text-xs font-bold tracking-[0.18em] uppercase text-[#153B70]">
          Loading 3D Building
        </p>
        <p className="mt-1 text-xs text-[#64748B]">
          {clampedProgress !== null && clampedProgress > 0
            ? `Preparing architectural model (${clampedProgress}%)`
            : "Preparing interactive architectural view..."}
        </p>

        <div className="mt-3 h-1 w-36 overflow-hidden rounded-full bg-[#153B70]/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#153B70] via-[#2185C5] to-[#E97824] transition-all duration-300"
            style={{
              width: clampedProgress !== null && clampedProgress > 0 ? `${clampedProgress}%` : "45%",
            }}
          />
        </div>
      </div>
    </div>
  );
}
