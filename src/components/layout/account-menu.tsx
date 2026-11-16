"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { signOutAction } from "@/app/auth/actions";
import type { ClientAuthUser } from "@/lib/auth/use-auth-user";

const ROLE_DESTINATION: Record<NonNullable<ClientAuthUser["role"]>, string> = {
  patient: "/patient",
  staff: "/admin",
  provider: "/admin",
  admin: "/admin",
};

/**
 * The header's only auth-aware chrome this milestone — a "Sign in" link for
 * a visitor, or a compact account menu for a signed-in user. `authUser`
 * comes from `useAuthUser()` (client-side; see that hook for why it's not
 * read server-side in the layout).
 */
export function AccountMenu({ authUser }: { authUser: ClientAuthUser | null }) {
  const pathname = usePathname();

  if (!authUser) {
    return (
      <Button asChild variant="ghost" size="sm" className="hidden lg:inline-flex">
        <Link href={`/auth/sign-in?next=${encodeURIComponent(pathname)}`}>Sign in</Link>
      </Button>
    );
  }

  const destination = authUser.role ? ROLE_DESTINATION[authUser.role] : "/";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
          <UserRound className="size-4" aria-hidden="true" />
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel className="max-w-[200px] truncate font-normal text-muted-foreground">
          {authUser.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={destination}>{authUser.role === "patient" ? "My account" : "Practice area"}</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => signOutAction()}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
