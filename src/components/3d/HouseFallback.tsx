"use client";

import Image from "next/image";

interface HouseFallbackProps {
  reason?: "webgl-unsupported" | "load-error";
}

export default function HouseFallback({
  reason = "webgl-unsupported",
}: HouseFallbackProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F7F8FA]">
      <Image
        src="/images/hero-architecture.jpg"
        alt="Contemporary commercial and residential building featuring structural steel framing, exposed concrete, and glass curtain walls"
        width={1200}
        height={896}
        preload={true}
        loading="eager"
        sizes="(max-width: 1023px) 100vw, 48vw"
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#153B70] backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E97824]" aria-hidden="true" />
        <span>
          {reason === "load-error"
            ? "Architectural Preview"
            : "Static Architectural Preview"}
        </span>
      </div>
    </div>
  );
}
