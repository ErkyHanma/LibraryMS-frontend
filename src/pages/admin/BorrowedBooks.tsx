import SearchInput from "@/components/admin/SearchInput";
import TableSkeleton from "@/components/admin/TableSkeleton";
import TableWrapper from "@/components/admin/TableWrapper";
import useDebounce from "@/hooks/useDebounce";
import { useGetBorrowedBooks } from "@/services/admin/queries";
import { useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const BorrowedBooks = () => {
  const { user } = useAuth();
  const isLibrarian = user?.role.toUpperCase() === "LIBRARIAN";
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");
  const [status, setStatus] = useState<string | undefined>();

  const debounceSearchTerm = useDebounce(searchTerm, 500);

  const filters = useMemo(
    () => ({
      page: page,
      limit: 10, // Default 10
      order: order,
      status: status,
    }),
    [page, order, status],
  );

  const handleOrderChange = (newOrder: string) => {
    setOrder(newOrder);
    setPage(1);
  };

  const handleStatusChange = (status: string) => {
    setStatus((prev) =>
      prev?.toLowerCase() === status.toLowerCase() ? "" : status,
    );
    setPage(1);
  };

  const { data, isFetching } = useGetBorrowedBooks(debounceSearchTerm, filters);

  return (
    <div className="min-h-screen w-full pt-20 pb-4 md:pt-4">
      {/* Header Section */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-ink">
            Borrowed Books
          </h1>
          <p className="text-sm text-muted-foreground">Check all your borrowed books</p>
        </div>

        <SearchInput
          placeholder="Search books by title or user"
          searchValue={searchTerm}
          handleSearch={setSearchTerm}
        />
      </div>

      {isFetching || !data ? (
        <TableSkeleton />
      ) : (
        <TableWrapper
          data={data.data}
          meta={data.meta}
          type="BorrowedBooks"
          setOrder={handleOrderChange}
          order={order}
          status={isLibrarian ? undefined : status}
          setStatus={isLibrarian ? undefined : handleStatusChange}
          setPage={setPage}
        />
      )}
    </div>
  );
};

export default BorrowedBooks;
