import { formatDate } from "@/lib/utils";
import { useLoadBorrowingRequestPickupPass } from "@/services/admin/mutations";
import { useCancelBorrowingRequest } from "@/services/books/mutations";
import type {
  BorrowingRequestDto,
  BorrowingRequestStatus,
  PickupPassDto,
} from "@/types";
import {
  BookOpen,
  Calendar,
  Clock,
  Copy,
  Download,
  MessageSquareX,
  Ticket,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import DialogWrapper from "../admin/DialogWrapper";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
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
  const { mutate: cancel, isPending: isCancelling } =
    useCancelBorrowingRequest();
  const {
    mutate: loadPickupPass,
    mutateAsync: loadPickupPassAsync,
    isPending: isLoadingPickupPass,
  } = useLoadBorrowingRequestPickupPass();
  const [pickupPass, setPickupPass] = useState<PickupPassDto | null>(null);
  const [isDownloadingPass, setIsDownloadingPass] = useState(false);

  const hint = request ? statusHints[request.status] : "";
  const canCancel =
    request?.status === "Pending" || request?.status === "Approved";
  const activePass =
    pickupPass?.borrowingRequestId === request?.borrowingRequestId
      ? pickupPass
      : null;

  const handleOpenChange = (open: boolean) => {
    if (!open) setPickupPass(null);
    onOpenChange(open);
  };

  const handleCancel = () => {
    if (!request) return;

    cancel(request.borrowingRequestId, {
      onSuccess: () => {
        toast.success("Borrowing request cancelled.");
        handleOpenChange(false);
      },
      onError: (error: Error) => {
        toast.error(`Unable to cancel request: ${error.message}`);
      },
    });
  };

  const handleLoadPickupPass = () => {
    if (!request) return;

    loadPickupPass(request.borrowingRequestId, {
      onSuccess: (pass) => setPickupPass(pass),
      onError: (error: Error) => {
        toast.error(`Unable to load pickup pass: ${error.message}`);
      },
    });
  };

  const handleCopyToken = async (token: string | null) => {
    if (!token) return;

    try {
      await navigator.clipboard.writeText(token);
      toast.success("Pickup pass token copied.");
    } catch {
      toast.error("Could not copy the pickup pass token.");
    }
  };

  const handleDownloadPass = async () => {
    if (!request) return;

    setIsDownloadingPass(true);

    try {
      const freshPass = await loadPickupPassAsync(request.borrowingRequestId);
      setPickupPass(freshPass);

      if (!freshPass.token) {
        toast.error("No pickup pass token is available.");
        return;
      }

      const { downloadPickupPassPdf } = await import("@/lib/pdf/pickupPassPdf");
      await downloadPickupPassPdf(request, freshPass);
      toast.success("Pickup pass PDF downloaded.");
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Please try again.";
      toast.error(`Unable to download pickup pass: ${message}`);
    } finally {
      setIsDownloadingPass(false);
    }
  };

  return (
    <Dialog open={Boolean(request)} onOpenChange={handleOpenChange}>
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
                <div className="flex h-24 w-16 items-center justify-center rounded bg-muted text-muted-foreground">
                  <BookOpen className="h-6 w-6" />
                </div>
              )}

              <div className="flex-1">
                <h4 className="font-semibold text-ink">
                  {request.book?.title ?? "Unknown book"}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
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
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Requested: {formatDate(request.requestedAt)}</span>
              </div>

              {request.reviewedAt && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>Reviewed: {formatDate(request.reviewedAt)}</span>
                </div>
              )}

              {request.status === "Approved" && request.pickupExpiresAt && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>Pick up by: {formatDate(request.pickupExpiresAt)}</span>
                </div>
              )}
            </div>

            {request.status === "Approved" && (
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
                <p className="flex items-center gap-2 font-medium text-ink">
                  <Ticket className="h-4 w-4" />
                  Pickup pass
                </p>

                {activePass ? (
                  <>
                    <div className="mt-2 flex items-center gap-2">
                      <code className="min-w-0 flex-1 rounded bg-card p-3 font-mono text-xs break-all text-ink">
                        {activePass.token ?? "Unavailable"}
                      </code>
                      {activePass.token && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label="Copy pickup pass token"
                          className="shrink-0"
                          onClick={() => handleCopyToken(activePass.token)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <p className="mt-3 text-muted-foreground">
                      Expires: {formatDate(activePass.expiresAt)}
                    </p>
                    {activePass.token && (
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-3 w-full"
                        disabled={isDownloadingPass}
                        onClick={handleDownloadPass}
                      >
                        {isDownloadingPass ? (
                          <>
                            <Spinner className="size-4" />
                            Generating PDF...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            Download PDF
                          </>
                        )}
                      </Button>
                    )}
                    <p className="mt-2 text-muted-foreground">
                      Show this at the desk to collect the book.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-muted-foreground">
                      Load your pickup pass when you are ready to collect the
                      book.
                    </p>
                    <Button
                      type="button"
                      className="mt-3 w-full"
                      disabled={isLoadingPickupPass}
                      onClick={handleLoadPickupPass}
                    >
                      {isLoadingPickupPass ? (
                        <>
                          <Spinner className="size-4" />
                          Loading...
                        </>
                      ) : (
                        "Show pickup pass"
                      )}
                    </Button>
                  </>
                )}
              </div>
            )}

            {request.status === "Rejected" && (
              <div className="rounded-lg bg-destructive/5 p-3 text-sm">
                <p className="flex items-center gap-2 font-medium text-destructive">
                  <MessageSquareX className="h-4 w-4" />
                  Rejection reason
                </p>
                <p className="mt-2 text-destructive">
                  {request.rejectionReason || "No reason provided"}
                </p>
              </div>
            )}

            {canCancel && (
              <div className="border-t pt-4">
                <DialogWrapper
                  type="DANGER"
                  title="Cancel Borrowing Request"
                  description={
                    request.status === "Approved"
                      ? "Cancelling this approved request releases the reserved copy and revokes its pickup pass."
                      : "This request will be cancelled and can no longer be approved."
                  }
                  btnText={isCancelling ? "Cancelling..." : "Cancel request"}
                  onConfirm={handleCancel}
                  disabled={isCancelling}
                >
                  <Button
                    variant="destructive"
                    className="w-full"
                    disabled={isCancelling}
                  >
                    Cancel request
                  </Button>
                </DialogWrapper>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BorrowingRequestDetailDialog;
