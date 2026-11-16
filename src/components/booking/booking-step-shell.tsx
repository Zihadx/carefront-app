import { ArrowLeft } from "lucide-react";

import { Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

export function BookingStepShell({
  title,
  description,
  onBack,
  children,
}: {
  title: string;
  description?: string;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      {onBack && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="-ml-2.5 mb-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </Button>
      )}
      <Heading size="lg" as="h2" className="mb-2">
        {title}
      </Heading>
      {description && (
        <Text size="sm" tone="muted" className="mb-6 max-w-md">
          {description}
        </Text>
      )}
      {!description && <div className="mb-6" />}
      {children}
    </div>
  );
}
