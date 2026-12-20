import { formatDate } from "@/lib/utils";
import {
  useApproveBorrowingRequest,
  useCheckoutBorrowingRequest,
  useLoadBorrowingRequestPickupPass,
  useRejectBorrowingRequest,
} from "@/services/admin/mutations";
import type { BorrowingRequestStatus, PickupPassDto } from "@/types";
import { CircleAlert, ClipboardCheck, Ticket } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import DialogWrapper from "./DialogWrapper";

type BorrowingRequestActionsProps = {
  borrowingRequestId: number;
  status: BorrowingRequestStatus;
};

const BorrowingRequestActions = ({
  borrowingRequestId,
  status,
}: BorrowingRequestActionsProps) => {
  const navigate = useNavigate();
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [pickupPass, setPickupPass] = useState<PickupPassDto | null>(null);

  const { mutate: approve, isPending: isApproving } =
    useApproveBorrowingRequest();
  const { mutate: reject, isPending: isRejecting } =
    useRejectBorrowingRequest();
  const { mutate: loadPickupPass, isPending: isLoadingPickupPass } =
    useLoadBorrowingRequestPickupPass();
  const { mutate: checkout, isPending: isCheckingOut } =
    useCheckoutBorrowingRequest();

  const handleApprove = () => {
    approve(borrowingRequestId, {
      onSuccess: () => {
        toast.success("Borrowing request approved.");
        navigate("/admin/borrowing-requests");
      },
      onError: (error: Error) => {
        toast.error(`Unable to approve request: ${error.message}`);
      },
    });
  };

  const handleReject = () => {
    reject(
      {
        borrowingRequestId,
        rejectionReason: rejectionReason.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Borrowing request rejected.");
          setIsRejectOpen(false);
          navigate("/admin/borrowing-requests");
        },
        onError: (error: Error) => {
          toast.error(`Unable to reject request: ${error.message}`);
        },
      },
    );
  };

  const handleLoadPickupPass = () => {
    loadPickupPass(borrowingRequestId, {
      onSuccess: (pass) => {
        setPickupPass(pass);
        toast.success("Pickup pass loaded.");
      },
      onError: (error: Error) => {
        toast.error(`Unable to load pickup pass: ${error.message}`);
      },
    });
  };

  const handleCheckout = () => {
    if (!pickupPass?.token) {
      toast.error("No pickup pass token is available.");
      return;
    }

    checkout(pickupPass.token, {
      onSuccess: () => {
        toast.success("Book checked out successfully.");
        navigate("/admin/borrowed-books");
      },
      onError: (error: Error) => {
        toast.error(`Unable to check out book: ${error.message}`);
      },
    });
  };

  if (status === "Pending") {
    return (
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
          <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-bold text-ink">Decision</h2>
        </div>

        <p className="text-sm text-muted-foreground">
          Approve this request to create a pickup pass, or reject it with an
          optional reason.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <DialogWrapper
            type="SUCCESS"
            title="Approve Borrowing Request"
            description="Approve this borrowing request and create a pickup pass for the requester."
            btnText={isApproving ? "Approving..." : "Approve request"}
            onConfirm={handleApprove}
            disabled={isApproving}
          >
            <Button
              disabled={isApproving}
              className="bg-status-returned text-white hover:bg-status-returned/90"
            >
              Approve request
            </Button>
          </DialogWrapper>

          <Button
            variant="destructive"
            disabled={isRejecting}
            onClick={() => setIsRejectOpen(true)}
          >
            Reject request
          </Button>
        </div>

        <Dialog open={isRejectOpen} onOpenChange={setIsRejectOpen}>
          <DialogContent className="sm:max-w-100">
            <DialogHeader className="flex flex-col items-center gap-4">
              <div className="flex h-22 w-22 items-center justify-center rounded-full bg-destructive/25">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive">
                  <CircleAlert className="size-8 text-white" />
                </div>
              </div>

              <DialogTitle>Reject Borrowing Request</DialogTitle>
              <DialogDescription className="text-center">
                Reject this borrowing request. You can include an optional
                reason for the requester.
              </DialogDescription>
            </DialogHeader>

            <div className="flex w-full flex-col gap-2">
              <Label htmlFor="rejectionReason">Rejection Reason</Label>
              <Textarea
                id="rejectionReason"
                rows={6}
                maxLength={500}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Optional reason for rejection"
                className="max-h-60 min-h-32 resize-none border border-border bg-card text-sm"
              />
              <p className="text-right text-xs text-muted-foreground">
                {rejectionReason.length}/500
              </p>

              <Button
                disabled={isRejecting}
                className="bg-destructive hover:bg-destructive/90 w-full text-white"
                onClick={handleReject}
              >
                {isRejecting ? "Rejecting..." : "Reject request"}
              </Button>
              <DialogClose asChild>
                <Button variant="outline" className="w-full">
                  Cancel
                </Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  if (status === "Approved") {
    return (
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
          <Ticket className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-bold text-ink">Pickup & Checkout</h2>
        </div>

        {!pickupPass ? (
          <>
            <p className="text-sm text-muted-foreground">
              Load the pickup pass before checking out the book.
            </p>
            <Button
              className="mt-5 w-full"
              disabled={isLoadingPickupPass}
              onClick={handleLoadPickupPass}
            >
              {isLoadingPickupPass ? "Loading..." : "Load pickup pass"}
            </Button>
          </>
        ) : (
          <>
            <div className="rounded-lg bg-muted/40 p-4 text-sm">
              <p className="font-medium text-ink">Pickup pass token</p>
              <code className="mt-2 block rounded bg-card p-2 font-mono text-xs break-all text-ink">
                {pickupPass.token ?? "Unavailable"}
              </code>
              <p className="mt-3 text-muted-foreground">
                Expires: {formatDate(pickupPass.expiresAt)}
              </p>
            </div>

            <DialogWrapper
              type="SUCCESS"
              title="Checkout Book"
              description="Confirm that the pickup pass has been verified and check out this book."
              btnText={isCheckingOut ? "Checking out..." : "Checkout book"}
              onConfirm={handleCheckout}
              disabled={isCheckingOut || !pickupPass.token}
            >
              <Button
                className="mt-5 w-full"
                disabled={isCheckingOut || !pickupPass.token}
              >
                Checkout book
              </Button>
            </DialogWrapper>
          </>
        )}
      </div>
    );
  }

  return null;
};

export default BorrowingRequestActions;
