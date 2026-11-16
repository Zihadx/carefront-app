import Link from "next/link";
import { AlertCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Heading, Text } from "@/components/ui/typography";
import { KNOWLEDGE_CATEGORY_LABELS } from "@/lib/ai/knowledge-retrieval";
import type { StructuredResponse } from "@/lib/ai/response-builder";
import type { PracticeConfig } from "@/types/practice";

/**
 * The "answer card" brief §32 asks for: a question, a concise answer,
 * which knowledge categories informed it (§27's "source indicators"), and
 * the relevant CTAs — as a standalone card rather than a chat bubble,
 * since AI Search is its own surface, distinct from the concierge chat
 * (M13) even though both run through the same pipeline (M14/M15).
 */
export function AnswerCard({
  question,
  response,
  practice,
}: {
  question: string;
  response: StructuredResponse;
  practice: PracticeConfig;
}) {
  const article = response.recommendedArticles?.[0]
    ? practice.resources.find((r) => r.id === response.recommendedArticles?.[0])
    : undefined;

  return (
    <div className="border border-border bg-surface p-6 sm:p-8">
      <Text size="sm" tone="muted" className="mb-2">
        {question}
      </Text>
      <div className="flex items-start gap-2.5">
        {response.escalationRequired && (
          <AlertCircle className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
        )}
        <Heading size="md" as="h2" className="font-normal leading-snug">
          {response.answer}
        </Heading>
      </div>

      {response.sources.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Sources:</span>
          {response.sources.map((source) => (
            <Badge key={source} variant="outline">
              {KNOWLEDGE_CATEGORY_LABELS[source]}
            </Badge>
          ))}
        </div>
      )}

      {(response.recommendedAction || response.compareAction || response.bookingAction || article) && (
        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
          {article && (
            <Link
              href={`/resources/${article.slug}`}
              className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 text-sm font-medium text-accent-soft-foreground transition-colors hover:border-accent"
            >
              Read: {article.title}
            </Link>
          )}
          {response.recommendedAction && (
            <Link
              href={response.recommendedAction.href}
              className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 text-sm font-medium text-accent-soft-foreground transition-colors hover:border-accent"
            >
              {response.recommendedAction.label}
            </Link>
          )}
          {response.compareAction && (
            <Link
              href={response.compareAction.href}
              className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 text-sm font-medium text-accent-soft-foreground transition-colors hover:border-accent"
            >
              {response.compareAction.label}
            </Link>
          )}
          {response.bookingAction && (
            <Link
              href={response.bookingAction.href}
              className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              {response.bookingAction.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
