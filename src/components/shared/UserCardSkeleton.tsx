import { Skeleton } from "@/components/ui/skeleton";

const UserCardSkeleton = () => {
  return (
    <div className="flex w-full max-w-80 flex-col items-center rounded-lg bg-muted/40 px-2 py-3">
      {/* Avatar */}
      <Skeleton className="h-14 w-14 rounded-full bg-muted" />

      {/* Name */}
      <Skeleton className="mt-2 h-4 w-32 bg-muted" />

      {/* Email */}
      <Skeleton className="mt-2 h-3 w-44 bg-muted" />
    </div>
  );
};

export default UserCardSkeleton;
