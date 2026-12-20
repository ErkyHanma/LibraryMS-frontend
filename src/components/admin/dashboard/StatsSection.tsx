import StatCard from "@/components/shared/StatCard";
import StatCardSkeleton from "@/components/shared/StatCardSkeleton";
import { useGetDashboard } from "@/services/admin/queries";
import { BookMarked, LibraryBig, TriangleAlert, Users } from "lucide-react";

const StatsSection = () => {
  const { data: stats, isFetching } = useGetDashboard();

  return (
    <section className="mt-2 mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {isFetching || !stats ? (
        <>
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </>
      ) : (
        <>
          <StatCard
            iconBgColor="bg-status-returned/10"
            iconColor="text-status-returned"
            value={stats.totalBooks}
            label="Total Books"
            icon={<LibraryBig />}
          />
          <StatCard
            iconBgColor="bg-primary/10"
            iconColor="text-primary"
            value={stats.totalBorrowedRecords}
            label="Borrowed Books"
            icon={<BookMarked />}
          />
          <StatCard
            iconBgColor="bg-destructive/10"
            iconColor="text-destructive"
            value={stats.totalOverdueBooks}
            label="Overdue Books"
            icon={<TriangleAlert />}
          />
          <StatCard
            iconBgColor="bg-marigold/20"
            iconColor="text-ink"
            value={stats.totalUsers}
            label="Total Users"
            icon={<Users />}
          />
        </>
      )}
    </section>
  );
};

export default StatsSection;
