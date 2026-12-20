import type { BorrowStatus } from "@/types";
import { CheckCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import DialogWrapper from "./DialogWrapper";
import { useReturnBorrowedBookAction } from "@/services/admin/mutations";
import { toast } from "sonner";

interface BorrowedBooksActionCellProps {
  borrowedBookId: number;
  status: BorrowStatus;
}

const BorrowedBooksActionCell = ({
  borrowedBookId,
  status,
}: BorrowedBooksActionCellProps) => {
  const { mutate: returnBorrowedBook, isPending } =
    useReturnBorrowedBookAction();

  const handleReturnBorrowedBookAction = async () => {
    returnBorrowedBook(borrowedBookId, {
      onSuccess: () => {
        toast.success("Book successfully marked as returned");
      },
      onError: (error: Error) => {
        toast.error(`Unable to mark book as returned: ${error.message}`);
      },
    });
  };

  const isReturned = status === "RETURNED" || status === "LATE RETURN";

  return (
    <div className="flex gap-3">
      <DialogWrapper
        type="SUCCESS"
        title="Confirm Book Return"
        description="Mark this book as returned and update the borrowing record. This action will close the active loan for this book."
        btnText={isPending ? "Processing return..." : "Confirm Return"}
        onConfirm={handleReturnBorrowedBookAction}
        disabled={isPending}
      >
        <button
          disabled={isReturned}
          className={`flex items-center justify-center gap-1 rounded-full bg-status-returned/10 px-2 py-1.5 font-medium text-status-returned transition duration-100 hover:bg-status-returned/15 ${isReturned ? "opacity-50 hover:bg-status-returned/15" : "cursor-pointer"} `}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="flex items-center">
                <CheckCircle className="size-5" />
              </span>
            </TooltipTrigger>
            <TooltipContent className="border-2 border-border bg-muted font-medium text-ink">
              <p>
                {isReturned ? "Book already returned" : "Mark book as returned"}
              </p>
            </TooltipContent>
          </Tooltip>
        </button>
      </DialogWrapper>
    </div>
  );
};

export default BorrowedBooksActionCell;
