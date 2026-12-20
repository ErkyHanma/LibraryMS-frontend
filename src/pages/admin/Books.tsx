import SearchInput from "@/components/admin/SearchInput";
import TableSkeleton from "@/components/admin/TableSkeleton";
import TableWrapper from "@/components/admin/TableWrapper";
import useDebounce from "@/hooks/useDebounce";
import { useGetBooks } from "@/services/admin/queries";
import { useMemo, useState } from "react";

const Books = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");

  const debounceSearchTerm = useDebounce(searchTerm, 500);

  const filters = useMemo(
    () => ({
      page: page,
      limit: 10,
      order: order,
    }),
    [page, order],
  );

  const handleOrderChange = (newOrder: string) => {
    setOrder(newOrder);
    setPage(1);
  };

  const { data, isFetching } = useGetBooks(debounceSearchTerm, filters);

  return (
    <div className="min-h-screen mb-4 w-full pt-20 md:pt-4">
      {/* Header Section */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-ink">Books</h1>
          <p className="text-sm text-muted-foreground">Manage your library's books</p>
        </div>
        <SearchInput
          placeholder="Search books by title or author"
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
          type="Books"
          setOrder={handleOrderChange}
          order={order}
          setPage={setPage}
        />
      )}
    </div>
  );
};

export default Books;
