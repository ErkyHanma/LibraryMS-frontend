import { Skeleton } from "@/components/ui/skeleton";

const BorrowingRequestCardSkeleton = () => {
  return (
    <div className="px-6 py-4">
      <div className="flex items-start gap-4">
        <Skeleton className="h-24 w-16 rounded bg-muted" />
        <div className="flex-1">
          <Skeleton className="h-6 w-48 bg-muted" />
          <Skeleton className="mt-2 h-4 w-64 bg-muted" />
          <Skeleton className="mt-3 h-4 w-40 bg-muted" />
        </div>
        <Skeleton className="h-6 w-20 rounded bg-muted" />
      </div>
    </div>
  );
};

export default BorrowingRequestCardSkeleton;
