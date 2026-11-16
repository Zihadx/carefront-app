import { getPracticeBySlug } from "@/data/practices";
import { geminiConfigured, runGemini } from "@/lib/ai/gemini-provider";
import { preflight, runLocalPipeline } from "@/lib/ai/local-pipeline";
import type { ConciergeReply, ConciergeRequest } from "@/lib/ai/reply";

export type ConciergeMode = "mock" | "gemini";

/** CONCIERGE_PROVIDER = auto (default) | mock | gemini. Auto uses Gemini when a key is present. */
export function resolveMode(): ConciergeMode {
  const configured = (process.env.CONCIERGE_PROVIDER ?? "auto").toLowerCase();
  if (configured === "mock") return "mock";
  if (configured === "gemini") return geminiConfigured() ? "gemini" : "mock";
  return geminiConfigured() ? "gemini" : "mock";
}

/**
 * Server entry point for every concierge answer.
 * Safety/handoff/small-talk are deterministic and run first, so an emergency
 * never waits on (or depends on) a model. Gemini failures degrade silently
 * to the local engine, tagged `engine-fallback` for observability.
 */
export async function generateConciergeReply(req: ConciergeRequest): Promise<ConciergeReply> {
  const pre = preflight(req);
  if (pre) return pre;

  if (resolveMode() === "gemini") {
    const practice = getPracticeBySlug(req.practiceSlug);
    if (practice) {
      try {
        return await runGemini(req, practice);
      } catch (err) {
        console.warn("[concierge] Gemini failed, using local engine:", err instanceof Error ? err.message : "unknown");
        const local = runLocalPipeline(req);
        return { ...local, meta: { ...local.meta, source: "engine-fallback" } };
      }
    }
  }
  return runLocalPipeline(req);
}
