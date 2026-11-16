"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Horizontal card carousel for chat answers. Works with every input:
 *  - touch / trackpad: native momentum scrolling with snap points
 *  - mouse: click-and-drag, plus visible prev/next buttons
 *  - keyboard: focus the rail and use ← → (Home / End jump to the ends)
 * Edge fades and arrows only appear when there is more to see, and a click
 * that ends a drag never triggers the card link underneath.
 */
export function ConciergeCardRail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const [edges, setEdges] = useState({ left: false, right: false });
  const [dragging, setDragging] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a,button");
    const step = (card?.offsetWidth ?? 220) + 10;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = ref.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d.active || !el) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved) el.scrollLeft = d.startLeft - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
    if (drag.current.moved) window.setTimeout(() => (drag.current.moved = false), 0);
    setDragging(false);
  };

  return (
    <div className="group/rail relative -mr-4 w-full">
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollByCard(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollByCard(-1);
          } else if (e.key === "Home") {
            ref.current?.scrollTo({ left: 0 });
          } else if (e.key === "End") {
            ref.current?.scrollTo({ left: ref.current.scrollWidth });
          }
        }}
        className={cn(
          "scroll-snap-x flex gap-2.5 [scroll-snap-type:x_proximity] [scroll-padding-left:2.375rem] overflow-x-auto overscroll-x-contain pb-1 pl-[2.375rem] pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          dragging ? "cursor-grabbing select-none [scroll-snap-type:none] [&_a]:pointer-events-none" : "cursor-grab"
        )}
      >
        {children}
      </div>

      {/* edge fades */}
      <span aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 left-[2rem] w-6 bg-gradient-to-r from-background to-transparent transition-opacity", edges.left ? "opacity-100" : "opacity-0")} />
      <span aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent transition-opacity", edges.right ? "opacity-100" : "opacity-0")} />

      {(edges.left || edges.right) && (
        <div className="mt-0.5 flex items-center justify-end gap-1.5 pr-6">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!edges.left}
            aria-label="Previous"
            className="flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:bg-muted disabled:opacity-35 disabled:hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!edges.right}
            aria-label="Next"
            className="flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:bg-muted disabled:opacity-35 disabled:hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
