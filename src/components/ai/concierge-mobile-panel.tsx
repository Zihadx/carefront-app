"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { ConciergeConversation } from "@/components/ai/concierge-conversation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closeConcierge, openConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/** Mobile-only (<lg) full-screen variant — a small corner panel doesn't work at mobile widths (brief §55). */
export function ConciergeMobilePanel() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.concierge.isOpen);
  const { practice } = useCurrentPractice();

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => dispatch(open ? openConcierge() : closeConcierge())}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-[color-mix(in_oklab,var(--cf-charcoal)_45%,transparent)] lg:hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          )}
        />
        <DialogPrimitive.Content
          className={cn(
            "fixed inset-0 z-50 flex flex-col bg-surface lg:hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
            "focus:outline-none"
          )}
        >
          <DialogPrimitive.Title className="sr-only">AI Concierge</DialogPrimitive.Title>
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="size-4 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">CareFront AI</p>
                <p className="text-xs text-muted-foreground">{practice.name}</p>
              </div>
            </div>
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                aria-label="Close AI Concierge"
                className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </DialogPrimitive.Close>
          </div>
          <div className="min-h-0 flex-1">
            <ConciergeConversation />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
