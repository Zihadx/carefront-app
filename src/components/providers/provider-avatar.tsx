import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

/**
 * Monogram avatar, used everywhere a provider is shown. Never a photograph:
 * these clinicians are fictional, and a stock or generated headshot would
 * put a real (or real-looking) face on an invented credentialed medical
 * professional. Real deployments swap in actual provider photography.
 */
export function ProviderAvatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "md" | "lg";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-accent-soft-foreground",
        size === "md" ? "size-16 text-lg" : "size-24 text-2xl"
      )}
    >
      {initials(name)}
    </span>
  );
}
