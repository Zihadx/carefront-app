"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ResourceCard, CONTENT_TYPE_LABELS } from "@/components/resources/resource-card";
import type { ResourceCategory, ResourceSummary } from "@/types/practice";

const ALL = "all";

/**
 * Care Library browser (brief §37/M18): category chips + content-type
 * filter + text search. Filter state is local — page-local UI with no
 * other consumer (§14).
 */
export function ResourceBrowser({
  resources,
  categories,
}: {
  resources: ResourceSummary[];
  categories: ResourceCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [contentType, setContentType] = useState<string>(ALL);
  const [query, setQuery] = useState("");

  const categoryName = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), [categories]);

  // Only offer a content-type option that's actually used — an empty
  // filter that always returns nothing isn't a useful filter.
  const availableContentTypes = useMemo(
    () => Array.from(new Set(resources.map((r) => r.contentType))),
    [resources]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((resource) => {
      if (activeCategory !== ALL && resource.categoryId !== activeCategory) return false;
      if (contentType !== ALL && resource.contentType !== contentType) return false;
      if (!q) return true;
      return (
        resource.title.toLowerCase().includes(q) || resource.excerpt.toLowerCase().includes(q)
      );
    });
  }, [resources, activeCategory, contentType, query]);

  const resetFilters = () => {
    setActiveCategory(ALL);
    setContentType(ALL);
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <FilterChip active={activeCategory === ALL} onClick={() => setActiveCategory(ALL)}>
            All resources
          </FilterChip>
          {categories.map((category) => (
            <FilterChip
              key={category.id}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </FilterChip>
          ))}
        </div>

        <div className="flex gap-2.5">
          <Select value={contentType} onValueChange={setContentType}>
            <SelectTrigger aria-label="Filter by content type" className="w-44">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All types</SelectItem>
              {availableContentTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {CONTENT_TYPE_LABELS[type]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="relative w-56">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search resources"
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              categoryName={categoryName.get(resource.categoryId)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SlidersHorizontal}
          title="No resources match these filters."
          description="Try a different category or type, or clear the filters to see everything."
          action={
            <Button size="sm" variant="secondary" onClick={resetFilters}>
              Clear filters
            </Button>
          }
          className="mt-6"
        />
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
