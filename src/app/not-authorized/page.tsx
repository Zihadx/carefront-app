import Link from "next/link";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

/**
 * Reached when `proxy.ts` (or a page's own `requireRole`) finds a real,
 * authenticated session that simply isn't the right role for the route —
 * distinct from `/auth/sign-in`, which is for no session at all. Redirecting
 * an already-signed-in patient back to sign-in for trying `/admin` would be
 * a confusing loop; this names what actually happened instead.
 */
export default function NotAuthorizedPage() {
  return (
    <main>
      <Container className="py-20">
        <EmptyState
          icon={ShieldAlert}
          title="You don't have access to this page."
          description="Your account doesn't have the right role for this area. If you think that's wrong, contact the practice."
          action={
            <Button asChild size="sm">
              <Link href="/">Back to home</Link>
            </Button>
          }
        />
      </Container>
    </main>
  );
}
