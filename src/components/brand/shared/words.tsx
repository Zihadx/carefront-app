import { createElement } from "react";

/**
 * Headline rendered as masked words (React-owned DOM, animated by
 * useBrandMotion via `data-words`). Screen readers get the full sentence.
 */
export function Words({
  text,
  as = "h2",
  className,
  italic = [],
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Words (lowercase, no punctuation) to render in the accent italic style. */
  italic?: string[];
}) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, "data-words": true, "aria-label": text },
    words.map((w, i) => (
      <span key={i} aria-hidden="true">
        <span
          className="inline-block overflow-hidden align-top"
          style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}
        >
          <span className={`word-inner inline-block ${italic.includes(w.toLowerCase().replace(/[^a-z]/g, "")) ? "brand-italic" : ""}`}>
            {w}
          </span>
        </span>
        {i < words.length - 1 ? " " : null}
      </span>
    ))
  );
}
