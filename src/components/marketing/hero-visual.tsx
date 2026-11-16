/**
 * An original, abstract editorial composition — not stock photography of
 * "patients" or "providers" (fabricating photos of real-looking people for
 * a fictional brand would misrepresent them as real) and not the generic
 * glowing-blob or medical-icon patterns the brief explicitly avoids (§07).
 *
 * Two of the three shapes read from the accent tokens, so switching the
 * active practice's brand override (M03/M04) retints this visual too —
 * the small warm-neutral circle stays constant across practices, giving
 * the composition a bit of variety rather than shifting as one flat block.
 */
export function HeroVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 640"
      className={className}
      role="img"
      aria-label="An abstract, calm composition of overlapping circles in the practice’s brand colors"
    >
      <circle cx="382" cy="300" r="190" fill="var(--accent-soft)" />
      <circle
        cx="270"
        cy="210"
        r="230"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <circle cx="205" cy="430" r="86" fill="var(--cf-sand)" />

      {/* Small dot cluster — restrained editorial texture, not a decorative pattern. */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={470 + col * 18}
            cy={90 + row * 18}
            r="2"
            fill="var(--cf-warm-gray)"
            fillOpacity="0.4"
          />
        ))
      )}
    </svg>
  );
}
