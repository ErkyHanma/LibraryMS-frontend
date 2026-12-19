import { BORROWING_REQUEST_STATUS_STYLES } from "@/constants";
import type { BorrowingRequestStatus } from "@/types";

const BorrowingRequestStatusBadge = ({
  status,
}: {
  status: BorrowingRequestStatus;
}) => {
  const style = BORROWING_REQUEST_STATUS_STYLES[status];

  return (
    <span
      className={`rounded px-3 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      {status}
    </span>
  );
};

export default BorrowingRequestStatusBadge;
