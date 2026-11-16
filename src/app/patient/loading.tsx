import { Skeleton } from "@/components/ui/skeleton";

export default function PatientLoading() {
  return (
    <div className="max-w-3xl" aria-busy="true">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="mt-10 h-8 w-1/2" />
      <Skeleton className="mt-3 h-5 w-1/3" />
      <Skeleton className="mt-12 h-16 w-full" />
    </div>
  );
}
