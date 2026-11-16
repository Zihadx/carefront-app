import Link from "next/link";

import { Text } from "@/components/ui/typography";
import { ProviderAvatar } from "@/components/providers/provider-avatar";
import type { ProviderSummary } from "@/types/practice";

export function ProviderCard({ provider }: { provider: ProviderSummary }) {
  return (
    <Link
      href={`/providers/${provider.id}`}
      className="group flex flex-col gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <ProviderAvatar name={provider.name} />
      <div>
        <p className="font-display text-xl text-foreground group-hover:text-accent">
          {provider.name}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {provider.title} · {provider.credentials}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{provider.experienceYears} years experience</p>
      </div>
      <Text size="sm" tone="muted">
        {provider.focus}
      </Text>
    </Link>
  );
}
