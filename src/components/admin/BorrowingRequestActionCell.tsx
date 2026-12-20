import { Link } from "react-router";

type BorrowingRequestActionCellProps = {
  borrowingRequestId: number;
};

const BorrowingRequestActionCell = ({
  borrowingRequestId,
}: BorrowingRequestActionCellProps) => (
  <Link
    to={`/admin/borrowing-requests/${borrowingRequestId}`}
    className="flex cursor-pointer gap-4 rounded-md bg-muted px-3 py-1 transition duration-100 hover:bg-border"
  >
    View
  </Link>
);

export default BorrowingRequestActionCell;
