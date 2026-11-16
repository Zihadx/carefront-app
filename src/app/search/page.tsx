"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/typography";
import { PageHeader } from "@/components/layout/page-header";
import { AnswerCard } from "@/components/ai/answer-card";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { getConciergeResponse } from "@/lib/ai/concierge-engine";
import type { StructuredResponse } from "@/lib/ai/response-builder";

const EXAMPLE_QUERIES = [
  "What services do you offer for sports injuries?",
  "Which treatments involve downtime?",
  "Do you offer financing?",
  "Which provider specializes in this service?",
  "How should I prepare for my appointment?",
];

interface Answered {
  question: string;
  response: StructuredResponse;
}

export default function SearchPage() {
  const { practice, terminology } = useCurrentPractice();
  const [query, setQuery] = useState("");
  const [answered, setAnswered] = useState<Answered[]>([]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const response = getConciergeResponse(trimmed, practice, terminology);
    setAnswered((prev) => [{ question: trimmed, response }, ...prev]);
    setQuery("");
  };

  return (
    <main>
      <PageHeader
        eyebrow="Ask About Your Care"
        title="Ask us anything about care here"
        intro="Search in plain language — services, pricing, financing, providers, or what to expect. Every answer draws only from what's actually published for this practice."
      />

      <Container className="py-12 lg:py-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(query);
          }}
          className="relative"
        >
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Which treatments involve downtime?"
            aria-label="Ask a question about care"
            className="h-14 pl-12 text-base"
          />
        </form>

        {answered.length === 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {EXAMPLE_QUERIES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => ask(example)}
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50 hover:bg-muted"
              >
                {example}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-5">
          {answered.map((item, i) => (
            <AnswerCard
              key={`${item.question}-${i}`}
              question={item.question}
              response={item.response}
              practice={practice}
            />
          ))}
        </div>

        {answered.length === 0 && (
          <Text size="sm" tone="muted" className="mt-10">
            Pick a question above, or type your own — answers are generated from this practice’s
            published services, pricing, and provider information, not a diagnosis or medical
            advice.
          </Text>
        )}
      </Container>
    </main>
  );
}
