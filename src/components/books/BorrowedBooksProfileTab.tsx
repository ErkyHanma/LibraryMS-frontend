import AppPagination from "@/components/books/AppPagination";
import BorrowedBookCard from "@/components/books/BorrowedBookCard";
import BorrowedBookCardSkeleton from "@/components/books/BorrowedBookCardSkeleton";
import ProfileStatusTabs from "@/components/books/ProfileStatusTabs";
import SortFilter from "@/components/shared/SortFilter";
import useDebounce from "@/hooks/useDebounce";
import { useGetBorrowedRecordsByUserId } from "@/services/books/queries";
import type { BorrowRecord } from "@/types";
import { ArrowUpDown, BookOpen, Search } from "lucide-react";
import { useLayoutEffect, useMemo, useState } from "react";

type BorrowedStatusTab = "ALL" | "BORROWED" | "RETURNED" | "OVERDUE";
type ResourceTab = "BORROWED" | "REQUESTS";

type ProfileTabError = {
  error: unknown;
  refetch: () => void;
};

const resourceTabs: { value: ResourceTab; label: string }[] = [
  { value: "BORROWED", label: "Borrowed Books" },
  { value: "REQUESTS", label: "Borrowing Requests" },
];

const borrowedStatusTabs: { value: BorrowedStatusTab; label: string }[] = [
  { value: "ALL", label: "All History" },
  { value: "BORROWED", label: "Currently Borrowed" },
  { value: "RETURNED", label: "Returned" },
  { value: "OVERDUE", label: "Overdue" },
];

type BorrowedBooksProfileTabProps = {
  userId: string;
  isDemo: boolean;
  isActive: boolean;
  isVisible: boolean;
  onActiveErrorChange: (value: ProfileTabError | null) => void;
  onResourceTabChange: (tab: ResourceTab) => void;
};

const BorrowedBooksProfileTab = ({
  userId,
  isDemo,
  isActive,
  isVisible,
  onActiveErrorChange,
  onResourceTabChange,
}: BorrowedBooksProfileTabProps) => {
  const resourceTab: ResourceTab = "BORROWED";

  const [status, setStatus] = useState<BorrowedStatusTab>("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");

  const debouncedSearch = useDebounce(search, 500);

  const filters = useMemo(
    () => ({
      page,
      limit: 10,
      status,
      order,
    }),
    [page, order, status],
  );

  const { data, isFetching, error, refetch } = useGetBorrowedRecordsByUserId(
    userId,
    debouncedSearch,
    filters,
    isActive,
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

  const handleStatusChange = (tab: BorrowedStatusTab) => {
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
      <div className="border-b border-gray-200 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Borrowing History
            </h3>
            <p className="text-sm text-gray-500">
              Manage and view book circulation history
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search history..."
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="rounded-lg border border-gray-300 py-2 pr-4 pl-10 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
          <div className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1">
            {resourceTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => onResourceTabChange(tab.value)}
                className={`flex-1 cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  resourceTab === tab.value
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <ProfileStatusTabs
          options={borrowedStatusTabs}
          activeTab={status}
          onChange={handleStatusChange}
        />
      </div>

      {isFetching || !data ? (
        Array.from({ length: 3 }).map((_, i) => (
          <BorrowedBookCardSkeleton key={i} />
        ))
      ) : (
        <div className="flex w-full flex-col">
          <div className="max-h-78.75 divide-y divide-gray-200 overflow-y-auto">
            {data.data.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <BookOpen className="mb-3 h-12 w-12 text-gray-400" />
                <p className="font-medium text-gray-600">No records found</p>
              </div>
            ) : (
              data.data.map((book: BorrowRecord) => (
                <BorrowedBookCard key={book.book.bookId} book={book} />
              ))
            )}
          </div>
          <div className="flex w-full justify-end border-t border-gray-200 p-6">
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

export default BorrowedBooksProfileTab;
