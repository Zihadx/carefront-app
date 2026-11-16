"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { ConciergeHeader } from "@/components/ai/concierge-header";
import { getPersona } from "@/config/concierge";

import { cn } from "@/lib/utils";
import { ConciergeConversation } from "@/components/ai/concierge-conversation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closeConcierge, openConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useIsDesktop } from "@/lib/use-is-desktop";

/** Mobile-only (<lg) full-screen variant — a small corner panel doesn't work at mobile widths (brief §55). */
export function ConciergeMobilePanel() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.concierge.isOpen);
  // The modal Dialog must only be "open" on small screens: an open Radix modal
  // disables pointer events on the rest of the page, which would make the
  // desktop panel (a separate element) completely unclickable.
  const isDesktop = useIsDesktop();
  const { practice } = useCurrentPractice();
  const scope = getPersona(practice.slug).scope;

  return (
    <DialogPrimitive.Root
      open={isOpen && !isDesktop}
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
            scope,
            "fixed inset-0 z-50 flex flex-col bg-background lg:hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
            "focus:outline-none"
          )}
        >
          <DialogPrimitive.Title className="sr-only">AI Concierge</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Chat with the {practice.name} virtual assistant</DialogPrimitive.Description>
          <ConciergeHeader
            close={
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close AI Concierge"
                  className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </DialogPrimitive.Close>
            }
          />
          <div className="min-h-0 flex-1">
            <ConciergeConversation />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
