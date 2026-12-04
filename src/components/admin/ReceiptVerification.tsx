import { BORROWED_BOOK_STATUS_STYLES } from "@/constants";
import { formatDate } from "@/lib/utils";
import { getBorrowRecordByReceiptId } from "@/services/admin/api";
import { ApiError } from "@/services/apiError";
import type { BorrowRecordVerification, BorrowStatus } from "@/types";
import { ReceiptText } from "lucide-react";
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
        className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
          <ReceiptText className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Verify a receipt</h2>
        </div>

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

        <p className="mt-2 text-xs text-gray-500">
          Find the loan behind a receipt presented at the desk.
        </p>

        {errorMessage && (
          <p role="alert" className="mt-4 text-sm text-red-700">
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
        <div className="mt-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Loan found</h3>
              <code className="mt-2 block rounded bg-gray-50 p-2 font-mono text-xs break-all text-gray-900">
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
              <dt className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                Book
              </dt>
              <dd className="mt-1 text-gray-900">{record.bookTitle}</dd>
              <dd className="text-gray-500">{record.bookAuthor}</dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                Borrower
              </dt>
              <dd className="mt-1 text-gray-900">{record.userFullName}</dd>
              <dd className="font-mono text-gray-500">{record.universityId}</dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                Borrowed
              </dt>
              <dd className="mt-1 text-gray-900">
                {formatDate(record.borrowDate)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                Due
              </dt>
              <dd className="mt-1 text-gray-900">
                {formatDate(record.dueDate)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                Returned
              </dt>
              <dd className="mt-1 text-gray-900">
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
