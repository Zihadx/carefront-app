import type { Metadata } from "next";

import { getPracticeBySlug, DEFAULT_PRACTICE_SLUG } from "@/data/practices";
import { ArticleDetailTemplate } from "@/components/resources/article-detail-template";

/**
 * A Server Component page, unlike every other dynamic detail route in
 * this project (`/services/[slug]`, `/results/[slug]`,
 * `/providers/[id]`) — those are all "use client" because they read the
 * active demo practice from Redux, which only exists client-side. That
 * means none of them currently generate real per-page metadata; they all
 * inherit the root layout's static title/description.
 *
 * This route is different because M19's own goal is "SEO/discovery-ready"
 * — leaving metadata unaddressed here specifically would leave the
 * milestone's own deliverable unmet. `generateMetadata` runs server-side
 * before any client Redux state exists, so it reads the default practice's
 * data directly. This is architecturally honest for what this project
 * actually is: a real single-tenant deployment only ever serves one
 * practice, so per-practice metadata switching is purely a demo-tooling
 * artifact of the practice switcher — real SEO would only ever need the
 * one real practice's data, exactly like this.
 *
 * The other three detail routes don't get this same treatment in this
 * milestone — retrofitting all of them is a larger, separate concern
 * appropriately scoped to the dedicated SEO pass in M29, not a quiet
 * side-effect of building the article system.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const practice = getPracticeBySlug(DEFAULT_PRACTICE_SLUG);
  const resource = practice?.resources.find((r) => r.slug === slug);

  if (!practice || !resource) {
    return { title: "Resource not found" };
  }

  return {
    title: `${resource.title} — ${practice.name}`,
    description: resource.excerpt,
    openGraph: {
      title: resource.title,
      description: resource.excerpt,
      type: "article",
      publishedTime: resource.publishedDate,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetailTemplate slug={slug} />;
}
