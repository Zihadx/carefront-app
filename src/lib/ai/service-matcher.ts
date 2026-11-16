import type { PracticeConfig, ServiceSummary } from "@/types/practice";

/**
 * Service matching (brief §31 — "Find the Right Care"). Distinct from
 * M14's intent-detection, which only recognizes a service mentioned by
 * name. This handles the goal-oriented case §31's own example is built
 * around: "I want to reduce facial lines but don't want surgery" names no
 * service at all — it describes what the person wants and, just as
 * important, what they want to avoid.
 *
 * Deterministic keyword/term-overlap scoring, not semantic search — the
 * same honest limitation as every other pipeline stage (brief §29's LLM
 * swap point applies here too). What it can do properly even without a
 * real model: treat "without X" / "don't want X" as a hard exclusion,
 * not just a low-weight signal, which is what makes the brief's own
 * example work correctly rather than merely plausibly.
 */

const STOPWORDS = new Set([
  "i","a","an","the","to","for","of","in","on","with","without","and","or","but","not",
  "no","do","don't","dont","want","wanting","my","me","is","are","was","were","be","been",
  "this","that","these","those","it","its","if","so","just","really","looking","would",
  "like","need","needs","get","getting","have","has","had","can","could","should","will",
]);

export interface ServiceMatch {
  service: ServiceSummary;
  score: number;
  matchedTerms: string[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

/** Extracts hard-excluded terms from phrases like "without surgery" or "don't want pain". Captures a single word per phrase — "without visible braces" only excludes "visible", not the full "visible braces" — a known limitation of the simple regex approach, appropriate for this demo's scope rather than building full phrase parsing. */
function extractExclusions(input: string): { excluded: Set<string>; cleanedInput: string } {
  const excluded = new Set<string>();
  let cleaned = input;

  const patterns = [/without\s+([a-z]+)/gi, /(?:don't|do not|dont)\s+want\s+([a-z]+)/gi, /\bno\s+([a-z]+)/gi];
  for (const pattern of patterns) {
    for (const match of input.matchAll(pattern)) {
      const term = match[1]?.toLowerCase();
      if (term && !STOPWORDS.has(term)) excluded.add(term);
      cleaned = cleaned.replace(match[0], " ");
    }
  }
  return { excluded, cleanedInput: cleaned };
}

/**
 * Ranks a practice's services against a free-text goal. Returns only
 * positive-scoring, non-excluded matches, highest first. Never returns a
 * service the exclusion terms rule out — this is a hard filter, not a
 * scoring penalty, matching how firmly "don't want X" reads in the
 * brief's own example.
 */
export function matchServices(goalText: string, practice: PracticeConfig, limit = 3): ServiceMatch[] {
  const { excluded, cleanedInput } = extractExclusions(goalText);
  const goalTokens = new Set(tokenize(cleanedInput));
  if (goalTokens.size === 0) return [];

  const results: ServiceMatch[] = [];

  for (const service of practice.services) {
    const rawHaystack = `${service.name} ${service.description} ${service.patientGoal}`.toLowerCase();

    // Strip the service's own negated phrasing before checking exclusions —
    // otherwise a service that describes itself as "non-surgical" would be
    // wrongly excluded by a "surgery" exclusion, since "non-surgical"
    // contains "surgical" as a substring. A service saying it does NOT
    // involve X should never be excluded for mentioning X.
    const sanitizedHaystack = Array.from(excluded).reduce(
      (text, term) => text.replace(new RegExp(`non-?${term}\\w*|without\\s+${term}\\w*`, "gi"), " "),
      rawHaystack
    );

    const isExcluded = Array.from(excluded).some((term) => sanitizedHaystack.includes(term));
    if (isExcluded) continue;

    // patientGoal is weighted higher — it's written in the same
    // patient-facing register the input is, so an overlap there is a
    // stronger signal than a match in the more clinical `description`.
    const goalTerms = tokenize(service.patientGoal);
    const descTerms = tokenize(service.description);
    const nameTerms = tokenize(service.name);

    const matched = new Set<string>();
    let score = 0;
    for (const token of goalTokens) {
      if (goalTerms.includes(token)) {
        score += 3;
        matched.add(token);
      } else if (nameTerms.includes(token)) {
        score += 2;
        matched.add(token);
      } else if (descTerms.includes(token)) {
        score += 1;
        matched.add(token);
      }
    }

    if (score > 0) {
      results.push({ service, score, matchedTerms: Array.from(matched) });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
