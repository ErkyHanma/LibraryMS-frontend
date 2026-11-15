import { formatDate } from "@/lib/utils";
import type { BorrowingRequestDto, BorrowingRequestStatus } from "@/types";
import { BookOpen, Calendar, Clock, MessageSquareX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import BorrowingRequestStatusBadge from "./BorrowingRequestStatusBadge";

type BorrowingRequestDetailDialogProps = {
  request: BorrowingRequestDto | null;
  onOpenChange: (open: boolean) => void;
};

const statusHints: Record<BorrowingRequestStatus, string> = {
  Pending: "Your request is waiting for library staff review.",
  Approved: "Your request was approved.",
  Rejected: "This request was rejected.",
  Cancelled: "You cancelled this request.",
  Expired: "The pickup window expired before the book was collected.",
  Fulfilled: "This request was fulfilled and the book was borrowed.",
};

const BorrowingRequestDetailDialog = ({
  request,
  onOpenChange,
}: BorrowingRequestDetailDialogProps) => {
  const hint = request ? statusHints[request.status] : "";

  return (
    <Dialog open={Boolean(request)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {request && (
          <>
            <DialogHeader>
              <DialogTitle>Borrowing Request Details</DialogTitle>
              <DialogDescription>{hint}</DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-4 border-y py-4">
              {request.book ? (
                <img
                  src={request.book.coverUrl}
                  alt={request.book.title}
                  className="h-24 w-16 rounded object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-24 w-16 items-center justify-center rounded bg-gray-100 text-gray-400">
                  <BookOpen className="h-6 w-6" />
                </div>
              )}

              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  {request.book?.title ?? "Unknown book"}
                </h4>
                <p className="mt-1 text-sm text-gray-500">
                  {request.book
                    ? `${request.book.author} • ${request.book.categories[0]?.name ?? "Uncategorized"}`
                    : "Book details unavailable"}
                </p>
                <div className="mt-3">
                  <BorrowingRequestStatusBadge status={request.status} />
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Requested: {formatDate(request.requestedAt)}</span>
              </div>

              {request.reviewedAt && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>Reviewed: {formatDate(request.reviewedAt)}</span>
                </div>
              )}

              {request.status === "Approved" && request.pickupExpiresAt && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>Pick up by: {formatDate(request.pickupExpiresAt)}</span>
                </div>
              )}
            </div>

            {request.status === "Rejected" && (
              <div className="rounded-lg bg-red-50 p-3 text-sm">
                <p className="flex items-center gap-2 font-medium text-red-700">
                  <MessageSquareX className="h-4 w-4" />
                  Rejection reason
                </p>
                <p className="mt-2 text-red-600">
                  {request.rejectionReason || "No reason provided"}
                </p>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BorrowingRequestDetailDialog;
