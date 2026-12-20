import BorrowedBooksProfileTab from "@/components/books/BorrowedBooksProfileTab";
import BorrowingRequestDetailDialog from "@/components/books/BorrowingRequestDetailDialog";
import BorrowingRequestProfileTab from "@/components/books/BorrowingRequestProfileTab";
import ProfileSidebar from "@/components/books/ProfileSidebar";
import ProfileSidebarSkeleton from "@/components/books/ProfileSidebarSkeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import StatCard from "@/components/shared/StatCard";
import StatCardSkeleton from "@/components/shared/StatCardSkeleton";
import { useAuth } from "@/contexts/AuthContext";
import { ApiError } from "@/services/apiError";
import { useGetUserProfile } from "@/services/books/queries";
import type { BorrowingRequestDto } from "@/types";
import { AlertTriangle, Bookmark, BookOpen } from "lucide-react";
import { useState } from "react";

type ResourceTab = "BORROWED" | "REQUESTS";

type ProfileTabError = {
  error: unknown;
  refetch: () => void;
};

const Profile = () => {
  const { user, isDemo } = useAuth();
  const userId = user?.id ?? "";

  const [resourceTab, setResourceTab] = useState<ResourceTab>("BORROWED");
  const [selectedRequest, setSelectedRequest] =
    useState<BorrowingRequestDto | null>(null);
  const [activeTabError, setActiveTabError] = useState<ProfileTabError | null>(
    null,
  );

  const {
    data,
    isLoading,
    error: getProfileError,
    refetch: refetchGetUserProfile,
  } = useGetUserProfile(userId);

  const handleResourceTabChange = (tab: ResourceTab) => {
    setResourceTab(tab);
    setSelectedRequest(null);
    setActiveTabError(null);
  };

  const pageError = getProfileError
    ? { error: getProfileError, refetch: refetchGetUserProfile }
    : activeTabError;

  return (
    <>
      {/* Keep the layout mounted so tab state survives a query error and retry. */}
      <div className={pageError ? "hidden" : "bg-muted/40"}>
        <div className="mx-auto max-w-7xl p-6">
          <div className="flex flex-col gap-6 md:flex-row">
            {/* Left Sidebar - Profile Card */}
            {!pageError &&
              (isLoading ? (
                <ProfileSidebarSkeleton />
              ) : (
                data && <ProfileSidebar user={data} />
              ))}

            {/* Main Content Area */}
            <div className="flex w-full flex-col">
              {/* Stats Cards */}
              {!pageError &&
                (isLoading ? (
                  <div className="mb-6 flex grid-cols-3 flex-col gap-4 md:grid">
                    <StatCardSkeleton />
                    <StatCardSkeleton />
                    <StatCardSkeleton />
                  </div>
                ) : (
                  data && (
                    <div className="mb-6 flex grid-cols-3 flex-col gap-4 md:grid">
                      <StatCard
                        icon={<BookOpen className="h-5 w-5" />}
                        value={data.totalBorrowed}
                        label="Total Borrowed"
                        iconBgColor="bg-primary/10"
                        iconColor="text-primary"
                      />

                      <StatCard
                        icon={<Bookmark className="h-5 w-5" />}
                        value={`${data.currentlyActive}/${data.maxAllowedBooks}`}
                        label="Currently Active"
                        iconBgColor="bg-status-returned/10"
                        iconColor="text-status-returned"
                      />

                      <StatCard
                        icon={<AlertTriangle className="h-5 w-5" />}
                        value={data.overdueBooks}
                        label="Overdue Books"
                        iconBgColor="bg-status-overdue/10"
                        iconColor="text-status-overdue"
                      />
                    </div>
                  )
                ))}

              {/* Borrowing History Section */}
              <div className="rounded-lg bg-card shadow-sm">
                <BorrowedBooksProfileTab
                  userId={userId}
                  isDemo={isDemo}
                  isActive={resourceTab === "BORROWED"}
                  isVisible={!pageError}
                  onActiveErrorChange={setActiveTabError}
                  onResourceTabChange={handleResourceTabChange}
                />

                <BorrowingRequestProfileTab
                  userId={userId}
                  isDemo={isDemo}
                  isActive={resourceTab === "REQUESTS"}
                  isVisible={!pageError}
                  onActiveErrorChange={setActiveTabError}
                  onResourceTabChange={handleResourceTabChange}
                  onSelectRequest={setSelectedRequest}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {pageError && (
        <ErrorState
          status={
            pageError.error instanceof ApiError
              ? pageError.error.status
              : undefined
          }
          onRetry={pageError.refetch}
          message={
            pageError.error instanceof ApiError
              ? pageError.error.getUserMessage()
              : undefined
          }
        />
      )}

      {!pageError && (
        <BorrowingRequestDetailDialog
          request={selectedRequest}
          onOpenChange={(open) => {
            if (!open) setSelectedRequest(null);
          }}
        />
      )}
    </>
  );
};

export default Profile;
