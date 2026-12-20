import SearchInput from "@/components/admin/SearchInput";
import TableSkeleton from "@/components/admin/TableSkeleton";
import TableWrapper from "@/components/admin/TableWrapper";
import StaffInvitationManagement from "@/components/admin/StaffInvitationManagement";
import useDebounce from "@/hooks/useDebounce";
import { useGetUsers } from "@/services/admin/queries";
import { useMemo, useState } from "react";

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("desc");
  const [status, setStatus] = useState("");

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
      prev.toLowerCase() === status.toLowerCase() ? "" : status,
    );
    setPage(1);
  };

  const { data, isFetching } = useGetUsers(debounceSearchTerm, filters);

  return (
    <div className="min-h-screen w-full pt-20 pb-8 md:pt-4">
      {/* Header Section */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-ink">Users</h1>
          <p className="text-sm text-muted-foreground">Check all the approved users</p>
        </div>
        <SearchInput
          placeholder="Search users by name, email or university ID"
          searchValue={searchTerm}
          handleSearch={setSearchTerm}
        />
      </div>

      <div className="mb-8">
        <StaffInvitationManagement />
      </div>

      {isFetching || !data ? (
        <TableSkeleton />
      ) : (
        <TableWrapper
          data={data.data}
          meta={data.meta}
          type="Users"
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

export default Users;
