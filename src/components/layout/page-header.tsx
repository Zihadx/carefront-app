import { Container } from "@/components/ui/container";
import { Display, Text } from "@/components/ui/typography";

/**
 * Shared header treatment for public pages beneath the homepage. Keeps the
 * entry moment consistent across Services, Results, Providers, Resources,
 * and Locations without each page re-deciding its own spacing and type
 * hierarchy.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-14 lg:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-medium tracking-wide text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <Display size="xl" as="h1" className="max-w-3xl">
          {title}
        </Display>
        {intro && (
          <Text size="lg" tone="muted" className="mt-5 max-w-2xl">
            {intro}
          </Text>
        )}
        {children}
      </Container>
    </div>
  );
}
