import AppPagination from "@/components/books/AppPagination";
import BorrowingRequestCard from "@/components/books/BorrowingRequestCard";
import BorrowingRequestCardSkeleton from "@/components/books/BorrowingRequestCardSkeleton";
import ProfileStatusTabs from "@/components/books/ProfileStatusTabs";
import SortFilter from "@/components/shared/SortFilter";
import useDebounce from "@/hooks/useDebounce";
import { useGetMyBorrowingRequests } from "@/services/books/queries";
import type { BorrowingRequestDto } from "@/types";
import { ArrowUpDown, ClipboardList, Search } from "lucide-react";
import { useLayoutEffect, useMemo, useState } from "react";

type RequestStatusTab = "ALL" | "PENDING" | "APPROVED" | "REJECTED";
type ResourceTab = "BORROWED" | "REQUESTS";

type ProfileTabError = {
  error: unknown;
  refetch: () => void;
};

const resourceTabs: { value: ResourceTab; label: string }[] = [
  { value: "BORROWED", label: "Borrowed Books" },
  { value: "REQUESTS", label: "Borrowing Requests" },
];

const requestStatusTabs: { value: RequestStatusTab; label: string }[] = [
  { value: "ALL", label: "All Requests" },
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
];

type BorrowingRequestProfileTabProps = {
  userId: string;
  isDemo: boolean;
  isActive: boolean;
  isVisible: boolean;
  onActiveErrorChange: (value: ProfileTabError | null) => void;
  onResourceTabChange: (tab: ResourceTab) => void;
  onSelectRequest: (request: BorrowingRequestDto) => void;
};

const BorrowingRequestProfileTab = ({
  userId,
  isDemo,
  isActive,
  isVisible,
  onActiveErrorChange,
  onResourceTabChange,
  onSelectRequest,
}: BorrowingRequestProfileTabProps) => {
  const resourceTab: ResourceTab = "REQUESTS";

  const [status, setStatus] = useState<RequestStatusTab>("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");

  const debouncedSearch = useDebounce(search, 500);

  const filters = useMemo(
    () => ({
      page,
      limit: 10,
      status: status === "ALL" ? undefined : status,
      order,
    }),
    [page, order, status],
  );

  const { data, isFetching, error, refetch } = useGetMyBorrowingRequests(
    userId,
    debouncedSearch,
    filters,
    isActive && !isDemo,
  );

  useLayoutEffect(() => {
    if (!isActive) {
      return;
    }

    onActiveErrorChange(error ? { error, refetch } : null);
  }, [isActive, error, refetch, onActiveErrorChange]);

  if (!isActive || !isVisible || error) {
    return null;
  }

  const handleStatusChange = (tab: RequestStatusTab) => {
    setStatus(tab);
    setPage(1);
  };

  const handleSearchChange = (term: string) => {
    setSearch(term);
    setPage(1);
  };

  const handleOrderChange = (newOrder: string) => {
    setOrder(newOrder);
    setPage(1);
  };

  return (
    <>
      <div className="border-b border-border p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-ink">
              Borrowing History
            </h3>
            <p className="text-sm text-muted-foreground">
              Manage and view book circulation history
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search requests..."
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="focus:ring-ring rounded-lg border border-border bg-card py-2 pr-4 pl-10 text-sm focus:ring-2 focus:outline-none"
              />
            </div>
            <SortFilter
              icon={<ArrowUpDown className="h-4 w-4" />}
              currentSort={order}
              onSortChange={handleOrderChange}
            />
          </div>
        </div>

        {!isDemo && (
          <div className="mb-4 flex gap-1 rounded-lg bg-muted p-1">
            {resourceTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => onResourceTabChange(tab.value)}
                className={`flex-1 cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  resourceTab === tab.value
                    ? "bg-card text-ink shadow-sm"
                    : "text-muted-foreground hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <ProfileStatusTabs
          options={requestStatusTabs}
          activeTab={status}
          onChange={handleStatusChange}
        />
      </div>

      {isFetching || !data ? (
        Array.from({ length: 3 }).map((_, i) => (
          <BorrowingRequestCardSkeleton key={i} />
        ))
      ) : (
        <div className="flex w-full flex-col">
          <div className="max-h-78.75 divide-y divide-border overflow-y-auto">
            {data.data.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ClipboardList className="mb-3 h-12 w-12 text-muted-foreground" />
                <p className="font-medium text-muted-foreground">
                  No borrowing requests found
                </p>
              </div>
            ) : (
              data.data.map((request) => (
                <BorrowingRequestCard
                  key={request.borrowingRequestId}
                  request={request}
                  onSelect={onSelectRequest}
                />
              ))
            )}
          </div>
          <div className="flex w-full justify-end border-t border-border p-6">
            <div className="w-auto">
              <AppPagination
                totalPage={data.meta.totalPage}
                currentPage={page}
                setPage={setPage}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BorrowingRequestProfileTab;
