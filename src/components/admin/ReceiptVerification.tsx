import { BORROWED_BOOK_STATUS_STYLES } from "@/constants";
import { formatDate } from "@/lib/utils";
import { getBorrowRecordByReceiptId } from "@/services/admin/api";
import { ApiError } from "@/services/apiError";
import type { BorrowRecordVerification, BorrowStatus } from "@/types";
import { useState, type FormEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Spinner } from "../ui/spinner";

type VerifyState =
  | { phase: "idle"; receiptId: string }
  | { phase: "searching"; receiptId: string }
  | { phase: "success"; record: BorrowRecordVerification }
  | { phase: "error"; receiptId: string; message: string };

const statusLabels: Record<BorrowStatus, string> = {
  BORROWED: "Borrowed",
  RETURNED: "Returned",
  OVERDUE: "Overdue",
  "LATE RETURN": "Late return",
};

function getVerificationStatus(record: BorrowRecordVerification): BorrowStatus {
  if (record.returnDate) {
    return new Date(record.returnDate) > new Date(record.dueDate)
      ? "LATE RETURN"
      : "RETURNED";
  }

  return record.isOverdue ? "OVERDUE" : "BORROWED";
}

function getVerifyErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Could not reach the server. Try again.";
  }

  if (error.status === 404) {
    return "No loan matches this receipt ID. Check the ID and try again.";
  }

  if (error.status === 401 || error.status === 403) {
    return "Your session expired or you do not have permission.";
  }

  return "Could not reach the server. Try again.";
}

const ReceiptVerification = () => {
  const [state, setState] = useState<VerifyState>({
    phase: "idle",
    receiptId: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (state.phase === "searching") {
      return;
    }

    const receiptId =
      state.phase === "success" ? state.record.receiptId : state.receiptId;

    if (!receiptId.trim()) {
      setState({
        phase: "error",
        receiptId: "",
        message: "Enter the receipt ID printed on the loan receipt.",
      });
      return;
    }

    setState({ phase: "searching", receiptId });

    try {
      const record = await getBorrowRecordByReceiptId(receiptId.trim());
      setState({ phase: "success", record });
    } catch (error) {
      setState({
        phase: "error",
        receiptId,
        message: getVerifyErrorMessage(error),
      });
    }
  };

  const record = state.phase === "success" ? state.record : null;
  const verificationStatus = record ? getVerificationStatus(record) : null;
  const statusStyle = verificationStatus
    ? BORROWED_BOOK_STATUS_STYLES[verificationStatus]
    : null;
  const receiptId =
    state.phase === "success" ? state.record.receiptId : state.receiptId;
  const isSearching = state.phase === "searching";
  const errorMessage = state.phase === "error" ? state.message : null;

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-border bg-card p-6 shadow-sm"
      >
        <Label htmlFor="receipt-id">Receipt ID</Label>
        <Input
          id="receipt-id"
          autoComplete="off"
          spellCheck={false}
          maxLength={100}
          value={receiptId}
          onChange={(event) =>
            setState({ phase: "idle", receiptId: event.target.value })
          }
          disabled={isSearching}
          placeholder="Paste the receipt ID from the loan receipt"
          className="mt-2 h-12 font-mono"
        />

        <p className="mt-2 text-xs text-muted-foreground">
          Find the loan behind a receipt presented at the desk.
        </p>

        {errorMessage && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {errorMessage}
          </p>
        )}

        <Button type="submit" disabled={isSearching} className="mt-6 w-full">
          {isSearching ? (
            <>
              <Spinner className="size-4" />
              Looking up receipt...
            </>
          ) : (
            "Verify receipt"
          )}
        </Button>
      </form>

      {record && verificationStatus && statusStyle && (
        <div className="mt-4 rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div>
              <h3 className="text-lg font-bold text-ink">Loan found</h3>
              <code className="mt-2 block rounded bg-muted/40 p-2 font-mono text-xs break-all text-ink">
                {record.receiptId}
              </code>
            </div>

            <span
              className={`shrink-0 rounded px-3 py-1 text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}
            >
              {statusLabels[verificationStatus]}
            </span>
          </div>

          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Book
              </dt>
              <dd className="mt-1 text-ink">{record.bookTitle}</dd>
              <dd className="text-muted-foreground">{record.bookAuthor}</dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Borrower
              </dt>
              <dd className="mt-1 text-ink">{record.userFullName}</dd>
              <dd className="font-mono text-muted-foreground">{record.universityId}</dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Borrowed
              </dt>
              <dd className="mt-1 text-ink">
                {formatDate(record.borrowDate)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Due
              </dt>
              <dd className="mt-1 text-ink">
                {formatDate(record.dueDate)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Returned
              </dt>
              <dd className="mt-1 text-ink">
                {record.returnDate
                  ? formatDate(record.returnDate)
                  : "Not returned"}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
};

export default ReceiptVerification;
