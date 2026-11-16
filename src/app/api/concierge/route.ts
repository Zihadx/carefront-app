import { NextResponse } from "next/server";
import { z } from "zod";

import { CONCIERGE_LIMITS } from "@/config/concierge";
import { getPracticeBySlug } from "@/data/practices";
import { generateConciergeReply, resolveMode } from "@/lib/ai/reply-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({
  practiceSlug: z.string().max(64),
  pagePath: z.string().max(200).optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(CONCIERGE_LIMITS.maxCharsPerMessage),
        meta: z
          .object({
            intent: z.string().max(80).optional(),
            serviceId: z.string().max(80).optional(),
            locationId: z.string().max(80).optional(),
            source: z.enum(["engine", "gemini", "engine-fallback"]).optional(),
          })
          .optional(),
      })
    )
    .min(1)
    .max(CONCIERGE_LIMITS.maxMessages),
});

/**
 * Best-effort in-memory rate limit (per server instance). Fine for a single
 * node; on serverless/multi-instance deployments back this with Redis/Upstash.
 */
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const { max, windowMs } = CONCIERGE_LIMITS.rateLimit;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return recent.length > max;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success || parsed.data.messages[parsed.data.messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!getPracticeBySlug(parsed.data.practiceSlug)) {
    return NextResponse.json({ error: "Unknown practice" }, { status: 400 });
  }

  const reply = await generateConciergeReply(parsed.data);
  return NextResponse.json(reply, { headers: { "Cache-Control": "no-store" } });
}

/** Non-sensitive status, handy for health checks and the admin demo. */
export async function GET() {
  return NextResponse.json({ provider: resolveMode() }, { headers: { "Cache-Control": "no-store" } });
}
