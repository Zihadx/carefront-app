"use client";

import { useState } from "react";
import { Provider } from "react-redux";

import { makeStore, type AppStore } from "@/lib/store/store";

/**
 * Root-level client providers. Named `AppProviders` (not `components/providers/`,
 * which is reserved for care-team provider profiles — brief §16/§24) to avoid
 * a domain-name collision in the folder taxonomy.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  // One store instance per browser session. useState's lazy initializer
  // (not a ref) is the React-Compiler-safe way to create a value once and
  // keep it stable across re-renders — Redux's `useRef` pattern from the
  // App Router docs now trips the `react-hooks/refs` lint rule.
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
