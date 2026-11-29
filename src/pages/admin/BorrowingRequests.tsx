import BookTabNavigation from "@/components/admin/BookTabNavigation";
import SearchInput from "@/components/admin/SearchInput";
import TableSkeleton from "@/components/admin/TableSkeleton";
import TableWrapper from "@/components/admin/TableWrapper";
import useDebounce from "@/hooks/useDebounce";
import { useGetBorrowingRequests } from "@/services/admin/queries";
import type { BorrowingRequestStatus } from "@/types";
import { BookOpen, ClipboardList } from "lucide-react";
import { useMemo, useState } from "react";

const tabs = [
  {
    path: "/admin/borrowed-books",
    label: "Borrowed Books",
    icon: BookOpen,
  },
  {
    path: "/admin/borrowing-requests",
    label: "Borrowing Requests",
    icon: ClipboardList,
  },
];

const BorrowingRequests = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");
  const [status, setStatus] = useState<BorrowingRequestStatus | "ALL">("ALL");

  const debounceSearchTerm = useDebounce(searchTerm, 500);

  const filters = useMemo(
    () => ({
      page,
      limit: 10,
      order,
      status: status === "ALL" ? undefined : status,
    }),
    [page, order, status],
  );

  const handleOrderChange = (newOrder: string) => {
    setOrder(newOrder);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleStatusChange = (value: string) => {
    if (value === "ALL") {
      setStatus("ALL");
      setPage(1);
      return;
    }

    setStatus(value as BorrowingRequestStatus);
    setPage(1);
  };

  const { data, isFetching } = useGetBorrowingRequests(
    debounceSearchTerm,
    filters,
  );

  return (
    <div className="min-h-screen w-full pt-20 pb-4 md:pt-4">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">
            Borrowing Requests
          </h1>
          <p className="text-sm text-gray-600">
            Review and manage borrowing requests
          </p>
        </div>

        <SearchInput
          placeholder="Search requests by book or user"
          searchValue={searchTerm}
          handleSearch={handleSearchChange}
        />
      </div>

      <div className="mb-2">
        <BookTabNavigation tabs={tabs} />
      </div>

      {isFetching || !data ? (
        <TableSkeleton />
      ) : (
        <TableWrapper
          data={data.data}
          meta={data.meta}
          type="BorrowingRequests"
          setOrder={handleOrderChange}
          order={order}
          status={status}
          setStatus={handleStatusChange}
          setPage={setPage}
        />
      )}
    </div>
  );
};

export default BorrowingRequests;
