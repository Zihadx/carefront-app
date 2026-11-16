import { Container } from "@/components/ui/container";
import { Heading, Text } from "@/components/ui/typography";
import { requireStaff } from "@/lib/auth/session";
import { signOutAction } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";

/**
 * Deliberately minimal — same reasoning as `/patient`. Proves route
 * protection works for the practice side of the role model (Staff,
 * Provider, Admin) without building anything the Admin Shell (M24) or Lead
 * CRM (M26) should own.
 */
export default async function AdminPage() {
  const user = await requireStaff("/admin");

  return (
    <main>
      <Container className="py-16 lg:py-24">
        <Heading size="xl" as="h1">
          Signed in as {user.email} ({user.role})
        </Heading>
        <Text size="lg" tone="muted" className="mt-2 max-w-xl">
          You&apos;re authenticated with practice-side access — this confirms the M21 authentication
          foundation. The real Admin Shell and practice command center arrive starting M24.
        </Text>
        <form action={signOutAction} className="mt-8">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </Container>
    </main>
  );
}
