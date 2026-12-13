import { useCreateBorrowingRequest } from "@/services/books/mutations";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { BookCheckIcon } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const BorrowingRequestBtnAction = ({
  bookId,
  bookTitle,
}: {
  bookId: number;
  bookTitle: string;
}) => {
  const { mutate: createBorrowingRequest, isPending } =
    useCreateBorrowingRequest();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, isDemo } = useAuth();

  if (!user || user.role.toUpperCase() !== "USER") {
    return null;
  }

  const handleCreateBorrowingRequest = () => {
    if (!user || !isAuthenticated) return;

    if (isDemo)
      return toast.error(
        `Demo accounts cannot send borrowing requests. Sign up for a full account to request books.`,
      );

    if (user.status.toUpperCase() !== "APPROVED") {
      toast.error(
        `Your account hasn't been approved yet. You'll receive an email once a decision is made.`,
      );

      setOpen(false);
      return;
    }

    return createBorrowingRequest(
      { bookId },
      {
        onSuccess: () => {
          toast.success(
            "Borrowing request sent! You'll usually hear back within 1–2 business days.",
          );
          setOpen(false);
        },
        onError: (error: Error) => {
          toast.error(`Unable to send borrowing request: ${error.message}`);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="form-btn px-6 py-5 sm:px-14">Request Book</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-100">
        <DialogHeader className="flex flex-col items-center gap-4">
          <div className="bg-primary/25 flex h-22 w-22 items-center justify-center rounded-full">
            <div className="bg-primary flex h-16 w-16 items-center justify-center rounded-full">
              <BookCheckIcon className="size-8 text-white" />
            </div>
          </div>

          <DialogTitle>Send Borrowing Request</DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-3 text-center">
              <p>
                You are about to send a borrowing request for{" "}
                <span className="text-foreground font-semibold">
                  "{bookTitle}"
                </span>
                .
              </p>

              <div className="bg-muted/50 rounded-lg p-3 text-sm">
                <p className="text-foreground mb-2 font-medium">
                  What happens next?
                </p>
                <p className="text-muted-foreground">
                  Library staff will review your request. You'll usually receive
                  a response within 1–2 business days.
                </p>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
        <div className="flex w-full flex-col gap-2">
          <Button
            onClick={handleCreateBorrowingRequest}
            disabled={isPending || isDemo}
            className="bg-primary hover:bg-primary/90 w-full text-white"
          >
            {isPending ? "Sending..." : "Send Request"}
          </Button>
          <DialogClose asChild>
            <Button variant="outline" className="w-full">
              Cancel
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BorrowingRequestBtnAction;
