"use client";

import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { LUMA_MEDIA, MOTION_MEDIA, MAISON_MEDIA, type MediaAsset } from "@/config/homepage-media";

export type BookingBrandKey = "luma" | "motion" | "maison" | "default";

export interface BookingTheme {
  key: BookingBrandKey;
  hero: MediaAsset | null;
  serviceImage: (serviceId: string) => MediaAsset | null;
  /** Page backdrop (light) behind the booking stage. */
  backdrop: string;
  /** Dark summary-panel background. */
  panel: string;
  /** Glass utility class for surfaces on the dark panel. */
  glass: string;
  /** Scope class so the stage inherits brand tokens even on a bare page. */
  scope: string;
}

export function useBookingTheme(): BookingTheme {
  const { practice } = useCurrentPractice();
  switch (practice.slug) {
    case "luma-dental-studio":
      return {
        key: "luma",
        hero: LUMA_MEDIA.interior,
        serviceImage: (id) => LUMA_MEDIA.services[id] ?? LUMA_MEDIA.interior,
        backdrop:
          "radial-gradient(60% 40% at 92% 0%, rgb(198 209 189 / 0.6), transparent 70%), radial-gradient(45% 40% at 0% 35%, rgb(198 166 117 / 0.22), transparent 70%), #f6f1e8",
        panel: "linear-gradient(165deg,#1d4a40 0%,#102923 70%,#0b1c18 100%)",
        glass: "lu-glass",
        scope: "luma",
      };
    case "motion-health":
      return {
        key: "motion",
        hero: MOTION_MEDIA.rehabRoom,
        serviceImage: (id) => MOTION_MEDIA.services[id] ?? MOTION_MEDIA.rehabRoom,
        backdrop:
          "radial-gradient(60% 40% at 95% 0%, rgb(184 220 224 / 0.75), transparent 70%), radial-gradient(45% 40% at 0% 40%, rgb(63 124 128 / 0.18), transparent 70%), #f1f5f3",
        panel: "linear-gradient(165deg,#15414f 0%,#0c1c25 80%)",
        glass: "mh-glass",
        scope: "mh",
      };
    case "maison-aesthetics":
      return {
        key: "maison",
        hero: MAISON_MEDIA.texture,
        serviceImage: (id) => MAISON_MEDIA.services[id] ?? MAISON_MEDIA.texture,
        backdrop:
          "radial-gradient(60% 45% at 92% 0%, rgb(243 205 185 / 0.75), transparent 70%), radial-gradient(45% 40% at 0% 45%, rgb(217 165 143 / 0.22), transparent 70%), #f6eee8",
        panel: "linear-gradient(165deg,#5a3341 0%,#2a1a1e 78%)",
        glass: "ms-glass-dark",
        scope: "maison",
      };
    default:
      return {
        key: "default",
        hero: null,
        serviceImage: () => null,
        backdrop: "transparent",
        panel: "linear-gradient(165deg,#2b2a28,#1b1a19)",
        glass: "border border-white/15 bg-white/10",
        scope: "",
      };
  }
}
