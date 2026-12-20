import AccountRequestSection from "@/components/admin/dashboard/AccountRequestSection";
import BorrowedBooksSection from "@/components/admin/dashboard/BorrowedBooksSection";
import RecentBooksSection from "@/components/admin/dashboard/RecentBooksSection";
import StatsSection from "@/components/admin/dashboard/StatsSection";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen w-full flex-col pt-20 lg:h-dvh lg:min-h-0 lg:overflow-clip md:pt-4 pb-4">
      {/* Header Section */}
      <div className="shrink-0">
        <h1 className="text-3xl font-semibold text-ink lg:text-2xl">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Welcome back! Here's what's happening with your library today.
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {/* Stats card section */}
        <div className="shrink-0">
          <StatsSection />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row">
          <div className="flex min-h-0 w-full flex-1 flex-col gap-4 lg:max-w-[60%]">
            {/* Borrowed Books section */}
            <div className="flex min-h-0 flex-[2] flex-col">
              <BorrowedBooksSection />
            </div>

            {/* Account Requests Section */}
            <div className="flex min-h-0 flex-[1] flex-col">
              <AccountRequestSection />
            </div>
          </div>

          {/* Recently Added Books Section */}
          <div className="flex min-h-0 flex-1 flex-col">
            <RecentBooksSection />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
