import { ArrowLeft } from "lucide-react";

export function BookingStepShell({
  title,
  description,
  onBack,
  kicker,
  children,
}: {
  title: string;
  description?: string;
  onBack?: () => void;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-white/60 px-4 py-2 text-sm text-foreground/80 backdrop-blur transition hover:bg-white hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </button>
      )}
      {kicker && <p className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-accent">{kicker}</p>}
      <h2 className="font-display text-[clamp(2rem,4.4vw,3rem)] leading-[1.05] tracking-tight text-foreground">{title}</h2>
      {description ? (
        <p className="mb-8 mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
      ) : (
        <div className="mb-8" />
      )}
      {children}
    </div>
  );
}
