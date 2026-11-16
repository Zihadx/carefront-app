"use client";

import { useEffect } from "react";

import { useCurrentPractice } from "@/lib/store/use-current-practice";

const ACCENT_VARS = ["--accent", "--accent-foreground", "--accent-soft", "--accent-soft-foreground"] as const;

/**
 * Applies the active practice's brand override at the document root.
 *
 * `BrandScope` (a div with inline styles) works for scoping an override to
 * one section, but Radix's Dialog/DropdownMenu/Select/Tooltip all portal
 * their content directly to `document.body` by default — outside any div's
 * subtree. A div-scoped override would silently not reach those portaled
 * elements (a dialog's primary button, a dropdown's checkmark). Setting the
 * same variables on `<html>` instead means every element — portaled or
 * not — inherits the correct accent for whichever practice is active.
 *
 * Renders nothing; this is a side-effect-only component.
 */
export function BrandVariables() {
  const { practice } = useCurrentPractice();

  useEffect(() => {
    const root = document.documentElement;
    const override = practice.brandOverride;

    if (override) {
      root.style.setProperty("--accent", override.accent);
      root.style.setProperty("--accent-foreground", override.accentForeground);
      root.style.setProperty("--accent-soft", override.accentSoft);
      root.style.setProperty("--accent-soft-foreground", override.accentSoftForeground);
    } else {
      ACCENT_VARS.forEach((v) => root.style.removeProperty(v));
    }

    return () => {
      ACCENT_VARS.forEach((v) => root.style.removeProperty(v));
    };
  }, [practice]);

  return null;
}
