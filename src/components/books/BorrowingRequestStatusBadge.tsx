import type { BorrowingRequestStatus } from "@/types";

const statusStyles: Record<BorrowingRequestStatus, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Cancelled: "bg-gray-100 text-gray-700",
  Expired: "bg-orange-100 text-orange-700",
  Fulfilled: "bg-blue-100 text-blue-700",
};

const BorrowingRequestStatusBadge = ({
  status,
}: {
  status: BorrowingRequestStatus;
}) => (
  <span
    className={`rounded px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
  >
    {status}
  </span>
);

export default BorrowingRequestStatusBadge;
