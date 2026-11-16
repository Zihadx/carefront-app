"use client";

import { useCallback, useRef, useState } from "react";

import { BrandImage } from "@/components/brand/shared/brand-image";
import type { MediaAsset } from "@/config/homepage-media";

/**
 * Before/after comparison slider. It compares two *renderings of the same
 * photograph* (an illustrative tone preview) — it deliberately never presents
 * stock imagery as a real patient result. Keyboard accessible via a native
 * range input.
 */
export function CompareSlider({
  asset,
  leftLabel,
  rightLabel,
  leftFilter,
  rightFilter,
  className,
}: {
  asset: MediaAsset;
  leftLabel: string;
  rightLabel: string;
  leftFilter: string;
  rightFilter: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={box}
      className={`relative select-none overflow-hidden touch-pan-y focus-within:ring-2 focus-within:ring-white/80 ${className ?? ""}`}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        fromEvent(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && fromEvent(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <BrandImage asset={asset} width={1400} className="absolute inset-0" imgClassName={rightFilter} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <BrandImage asset={asset} width={1400} className="absolute inset-0" imgClassName={leftFilter} />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur">
        {leftLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur">
        {rightLabel}
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/90" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white shadow-lg backdrop-blur-md">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 5 2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${leftLabel} and ${rightLabel}`}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0 [&::-webkit-slider-thumb]:size-11 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:opacity-0"
      />
    </div>
  );
}
