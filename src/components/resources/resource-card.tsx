import Link from "next/link";
import { BookOpen, HelpCircle, FileText, Scale, Video, UserRound, Quote } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ResourceContentType, ResourceSummary } from "@/types/practice";

export const CONTENT_TYPE_LABELS: Record<ResourceContentType, string> = {
  guide: "Guide",
  faq: "FAQ",
  "service-explainer": "Service Explainer",
  comparison: "Comparison",
  video: "Video",
  "provider-article": "Provider Article",
  "patient-story": "Patient Story",
};

const CONTENT_TYPE_ICONS: Record<ResourceContentType, typeof BookOpen> = {
  guide: BookOpen,
  faq: HelpCircle,
  "service-explainer": FileText,
  comparison: Scale,
  video: Video,
  "provider-article": UserRound,
  "patient-story": Quote,
};

export function ResourceCard({
  resource,
  categoryName,
}: {
  resource: ResourceSummary;
  categoryName?: string;
}) {
  const Icon = CONTENT_TYPE_ICONS[resource.contentType];

  return (
    <Link
      href={`/resources/${resource.slug}`}
      className="group flex flex-col gap-4 border border-border bg-surface p-6 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-xs font-medium text-accent">
          <Icon className="size-3.5" aria-hidden="true" />
          {CONTENT_TYPE_LABELS[resource.contentType]}
        </span>
        <span className="text-xs text-muted-foreground">{resource.readTimeMinutes} min read</span>
      </div>

      <h3 className="font-display text-xl leading-snug text-foreground group-hover:text-accent">
        {resource.title}
      </h3>

      <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{resource.excerpt}</p>

      {categoryName && (
        <div className="mt-auto pt-2">
          <Badge variant="neutral">{categoryName}</Badge>
        </div>
      )}
    </Link>
  );
}
