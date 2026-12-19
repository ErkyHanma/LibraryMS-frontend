import { Link } from "react-router";

type BorrowingRequestActionCellProps = {
  borrowingRequestId: number;
};

const BorrowingRequestActionCell = ({
  borrowingRequestId,
}: BorrowingRequestActionCellProps) => (
  <Link
    to={`/admin/borrowing-requests/${borrowingRequestId}`}
    className="flex cursor-pointer gap-4 rounded-md bg-gray-200 px-3 py-1 transition duration-100 hover:bg-gray-300"
  >
    View
  </Link>
);

export default BorrowingRequestActionCell;
