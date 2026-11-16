"use client";

import { Check, ChevronDown } from "lucide-react";

import { PRACTICES } from "@/data/practices";
import { SPECIALTY_LABELS } from "@/config/specialties";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSelectedPractice } from "@/lib/store/practice-slice";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

/**
 * Lets you switch between the three demo practices to see the same
 * components, pages, and navigation render correctly for a different
 * specialty. This is a demo-only affordance — a real deployment serves one
 * practice per site and would not ship this control.
 */
export function PracticeSwitcher() {
  const dispatch = useAppDispatch();
  const selectedSlug = useAppSelector((state) => state.practice.selectedSlug);
  const selected = PRACTICES.find((p) => p.slug === selectedSlug) ?? PRACTICES[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          {selected.name}
          <ChevronDown className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Demo Practice</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {PRACTICES.map((practice) => (
          <DropdownMenuItem
            key={practice.slug}
            onSelect={() => dispatch(setSelectedPractice(practice.slug))}
          >
            <div className="flex flex-1 flex-col">
              <span className="text-sm">{practice.name}</span>
              <span className="text-xs text-muted-foreground">
                {SPECIALTY_LABELS[practice.specialty]}
              </span>
            </div>
            {practice.slug === selectedSlug && (
              <Check className="size-4 text-accent" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
