"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
function register() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

const CLEAR = "opacity,visibility,transform,translate,rotate,scale,transition";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll choreography for a landing page. Elements opt in with data attributes:
 *   data-reveal            fade + rise on entering the viewport
 *   data-reveal-stagger    children of this element reveal in sequence
 *   data-parallax="0.15"   photo drifts at a fraction of scroll speed
 *   data-words             headline split into words and revealed
 * Nothing is hidden up-front with CSS, so content is visible without JS and
 * with reduced motion.
 */
export function useBrandMotion(ease: string, accent: "delicate" | "fluid") {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    register();
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const dur = accent === "delicate" ? 1.1 : 0.85;

    // Reveals are paused tweens played by a scroll "sweep" that fires for any
    // element at/above the lower viewport edge. Unlike one-shot ScrollTriggers
    // this can never leave content invisible after a fast scroll, anchor jump
    // or back-navigation scroll restore.
    const pending: { el: HTMLElement; tween: gsap.core.Tween }[] = [];
    const add = (el: HTMLElement, tween: gsap.core.Tween) => {
      tween.pause();
      pending.push({ el, tween });
    };
    const sweep = () => {
      const limit = window.innerHeight * 0.9;
      for (let i = pending.length - 1; i >= 0; i--) {
        if (pending[i].el.getBoundingClientRect().top < limit) {
          pending[i].tween.play();
          pending.splice(i, 1);
        }
      }
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        sweep();
      });
    };

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((h) => {
        add(
          h,
          gsap.fromTo(
            h.querySelectorAll(".word-inner"),
            { yPercent: 110, rotate: accent === "fluid" ? 3 : 0 },
            { yPercent: 0, rotate: 0, duration: dur, ease, stagger: 0.07, delay: 0.1 }
          )
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((n) => {
        add(n, gsap.from(n, { autoAlpha: 0, y: 28, duration: dur, ease, clearProps: CLEAR }));
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((g) => {
        // Children often carry CSS `transition` (hover lifts). Disable it while
        // GSAP drives them, then hand control back by clearing inline styles.
        const kids = Array.from(g.children) as HTMLElement[];
        kids.forEach((k) => (k.style.transition = "none"));
        add(
          g,
          gsap.from(kids, { autoAlpha: 0, y: 36, duration: dur, ease, stagger: 0.12, clearProps: CLEAR })
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((p) => {
        const amt = parseFloat(p.dataset.parallax ?? "0.12");
        gsap.fromTo(
          p,
          { yPercent: -amt * 100 },
          {
            yPercent: amt * 100,
            ease: "none",
            scrollTrigger: { trigger: p.parentElement ?? p, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
        );
      });
    }, el);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    requestAnimationFrame(sweep);
    // Fonts/images shift layout; sweep again once they settle.
    const t = window.setTimeout(sweep, 600);
    document.fonts?.ready.then(sweep);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [ease, accent]);

  return root;
}
