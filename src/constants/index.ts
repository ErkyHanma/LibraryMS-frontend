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
    bg: "bg-status-active/10",
    text: "text-status-active",
  },
  RETURNED: {
    bg: "bg-status-returned/10",
    text: "text-status-returned",
  },
  OVERDUE: {
    bg: "bg-status-overdue/10",
    text: "text-status-overdue",
  },
  "LATE RETURN": {
    bg: "bg-status-lateReturn/10",
    text: "text-status-lateReturn",
  },
};

export const ACCOUNT_REQUEST_STATUS_STYLES: Record<
  AccountRequestStatus,
  { bg: string; text: string }
> = {
  PENDING: {
    bg: "bg-marigold/20",
    text: "text-ink",
  },
  APPROVED: {
    bg: "bg-status-returned/10",
    text: "text-status-returned",
  },
  REJECTED: {
    bg: "bg-destructive/10",
    text: "text-destructive",
  },
};

export const BORROWING_REQUEST_STATUS_STYLES: Record<
  BorrowingRequestStatus,
  { bg: string; text: string }
> = {
  Pending: {
    bg: "bg-marigold/20",
    text: "text-ink",
  },
  Approved: {
    bg: "bg-status-returned/10",
    text: "text-status-returned",
  },
  Rejected: {
    bg: "bg-destructive/10",
    text: "text-destructive",
  },
  Cancelled: {
    bg: "bg-muted",
    text: "text-ink",
  },
  Expired: {
    bg: "bg-marigold/20",
    text: "text-ink",
  },
  Fulfilled: {
    bg: "bg-primary/10",
    text: "text-primary",
  },
};
