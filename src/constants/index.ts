import type {
  AccountRequestStatus,
  BorrowingRequestStatus,
  BorrowStatus,
  NavLink,
} from "@/types";

// Navigation Links
export const HEADER_NAV_LINKS: NavLink[] = [
  { label: "Home", route: "/home" },
  { label: "Search", route: "/search" },
];

// Display-only preview. The server calculates the real due date from LoanPolicy.
export const LOAN_PERIOD_DAYS = 14;

export const BORROWED_BOOK_STATUS_STYLES: Record<
  BorrowStatus,
  { bg: string; text: string }
> = {
  BORROWED: {
    bg: "bg-status-active",
    text: "text-status-active",
  },
  RETURNED: {
    bg: "bg-status-returned",
    text: "text-status-returned",
  },
  OVERDUE: {
    bg: "bg-status-overdue",
    text: "text-status-overdue",
  },
  "LATE RETURN": {
    bg: "bg-status-lateReturn",
    text: "text-status-lateReturn",
  },
};

export const ACCOUNT_REQUEST_STATUS_STYLES: Record<
  string | AccountRequestStatus,
  { bg: string; text: string }
> = {
  PENDING: {
    bg: "bg-gray-100",
    text: "text-gray-700",
  },
  APPROVED: {
    bg: "bg-green-100",
    text: "text-green-700",
  },
  REJECTED: {
    bg: "bg-red-100",
    text: "text-red-700",
  },
};

export const BORROWING_REQUEST_STATUS_STYLES: Record<
  BorrowingRequestStatus,
  { bg: string; text: string }
> = {
  Pending: {
    bg: "bg-amber-100",
    text: "text-amber-700",
  },
  Approved: {
    bg: "bg-green-100",
    text: "text-green-700",
  },
  Rejected: {
    bg: "bg-red-100",
    text: "text-red-700",
  },
  Cancelled: {
    bg: "bg-gray-100",
    text: "text-gray-700",
  },
  Expired: {
    bg: "bg-orange-100",
    text: "text-orange-700",
  },
  Fulfilled: {
    bg: "bg-blue-100",
    text: "text-blue-700",
  },
};
