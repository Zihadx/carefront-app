"use client";

import { useMemo } from "react";

import { useAppSelector } from "@/lib/store/hooks";
import { getPracticeBySlug, PRACTICES } from "@/data/practices";
import { resolveTerminology } from "@/config/specialties";

/**
 * Reads the selected practice slug from Redux and resolves it to a full
 * practice config plus its effective terminology (specialty defaults with
 * any per-practice overrides applied). This is the hook every
 * specialty-aware component should use instead of reading Redux directly.
 */
export function useCurrentPractice() {
  const selectedSlug = useAppSelector((state) => state.practice.selectedSlug);

  const practice = useMemo(
    () => getPracticeBySlug(selectedSlug) ?? PRACTICES[0],
    [selectedSlug]
  );

  const terminology = useMemo(
    () => resolveTerminology(practice.specialty, practice.terminologyOverrides),
    [practice]
  );

  return { practice, terminology };
}
