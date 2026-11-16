"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Menu, X, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import { signOutAction } from "@/app/auth/actions";
import type { NavItem } from "@/types/practice";
import type { ClientAuthUser } from "@/lib/auth/use-auth-user";

export function MobileNav({
  items,
  bookingLabel,
  askAiLabel,
  authUser,
}: {
  items: NavItem[];
  bookingLabel: string;
  askAiLabel: string;
  authUser: ClientAuthUser | null;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-[color-mix(in_oklab,var(--cf-charcoal)_45%,transparent)] lg:hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          )}
        />
        <DialogPrimitive.Content
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-surface p-6 shadow-lg lg:hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
            "focus:outline-none"
          )}
        >
          <DialogPrimitive.Title className="sr-only">Menu</DialogPrimitive.Title>
          <div className="flex items-center justify-between">
            <span className="font-display text-lg text-foreground">Menu</span>
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </DialogPrimitive.Close>
          </div>

          <nav aria-label="Primary" className="mt-8 flex flex-col gap-1">
            {items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-3 text-base font-medium transition-colors",
                    isActive ? "bg-muted text-foreground" : "text-foreground hover:bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6">
            {authUser ? (
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 truncate text-sm text-muted-foreground">
                  <UserRound className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{authUser.email}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    signOutAction();
                  }}
                  className="shrink-0 text-sm font-medium text-foreground underline underline-offset-2"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href={`/auth/sign-in?next=${encodeURIComponent(pathname)}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-base font-medium text-foreground"
              >
                <UserRound className="size-4" aria-hidden="true" />
                Sign in
              </Link>
            )}
            <Button
              variant="ghost"
              size="lg"
              onClick={() => {
                setOpen(false);
                dispatch(openConcierge());
              }}
            >
              {askAiLabel}
            </Button>
            <Button asChild size="lg" onClick={() => setOpen(false)}>
              <Link href="/booking">{bookingLabel}</Link>
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
