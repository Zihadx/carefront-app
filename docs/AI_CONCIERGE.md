# AI Concierge

One concierge for all three practices (Luma, Motion Health, Maison). It answers
from each practice's own data, never gives clinical advice, and hands anything
it can't resolve to a human on **WhatsApp** (or phone) instantly.

## Architecture

```
Browser (Redux conversation)
  └─ POST /api/concierge  ──► reply-service
        1. preflight (deterministic, no model): emergency / crisis /
           prompt-injection / "talk to a human" / small talk / off-topic
        2. engine = Gemini (if GEMINI_API_KEY) else local engine
              Gemini ─ grounded on practice data + knowledge base,
                       JSON-schema output, validated, banned-phrase filter,
                       low confidence → WhatsApp handoff
              Local  ─ context memory → knowledge-base match → intent engine
                       (existing: intent → retrieval → response → safety)
        3. any Gemini failure → local engine (source: "engine-fallback")
  └─ API unreachable (offline/static host)? → same local engine in the browser
```

Every reply has the same shape (`ConciergeReply`): text, follow-up chips,
rich cards (service / provider / location / article), an optional **handoff**
(WhatsApp + phone) and `meta` (intent, service in context, source).

## Turn on Gemini

```
GEMINI_API_KEY=...           # server-only; https://aistudio.google.com/apikey
GEMINI_MODEL=gemini-2.5-flash
CONCIERGE_PROVIDER=auto      # auto | mock | gemini
```
Nothing else changes. The key is read only in `src/lib/ai/gemini-provider.ts`,
which is imported only by the API route.

## WhatsApp handoff

Set digits-only numbers with country code (no "+"):
`NEXT_PUBLIC_WHATSAPP_LUMA`, `_MOTION`, `_MAISON`. Defaults are 555 demo
numbers that reach nobody. Handoff triggers: unanswerable question, clinical /
individual-health question, "talk to a human", low model confidence, a banned
phrase from the model, thumbs-down on an answer, plus an always-visible header
icon and footer link. The WhatsApp message is prefilled with the visitor's last
question. Emergencies show a call button only (no WhatsApp).

## Content

- `src/config/concierge.ts` — personas, WhatsApp numbers, limits.
- `src/data/concierge-knowledge.ts` — realistic policy/FAQ entries per practice
  (all fictional demo content: replace before launch). Used by both engines.
- Services, prices, providers and locations come from the practice config.

## Test

`npm run test:concierge` — 16 scenario checks on the local engine (context
follow-ups, FAQ, handoff, emergency, crisis, injection, off-topic, cards).

## Known limits

- Rate limiting is in-memory per server instance — use Redis/Upstash when
  running multiple instances.
- Conversations live in browser memory (reset on practice switch / reload).
- The Gemini path was verified against a local stand-in for the API; verify it
  once with a real key before launch.
