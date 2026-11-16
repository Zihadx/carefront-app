import { Suspense } from "react";

import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingFlow } from "@/components/booking/booking-flow";

export default function BookingPage() {
  return (
    <main>
      <Suspense fallback={<BookingLoadingFallback />}>
        <BookingFlow />
      </Suspense>
    </main>
  );
}

function BookingLoadingFallback() {
  return (
    <Container width="narrow" className="py-14 lg:py-20">
      <Skeleton className="mb-10 h-8 w-full" />
      <Skeleton className="mb-3 h-7 w-2/3" />
      <div className="flex flex-col gap-2.5">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    </Container>
  );
}
