import { Skeleton } from "@/components/ui/skeleton";

const BorrowingRequestCardSkeleton = () => {
  return (
    <div className="px-6 py-4">
      <div className="flex items-start gap-4">
        <Skeleton className="h-24 w-16 rounded bg-gray-200" />
        <div className="flex-1">
          <Skeleton className="h-6 w-48 bg-gray-200" />
          <Skeleton className="mt-2 h-4 w-64 bg-gray-200" />
          <Skeleton className="mt-3 h-4 w-40 bg-gray-200" />
        </div>
        <Skeleton className="h-6 w-20 rounded bg-gray-200" />
      </div>
    </div>
  );
};

export default BorrowingRequestCardSkeleton;
