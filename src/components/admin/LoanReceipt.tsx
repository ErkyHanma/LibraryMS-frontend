import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/contexts/AuthContext";
import { formatDate } from "@/lib/utils";
import type { BorrowRecord } from "@/types";
import { CheckCircle2, Copy, Download } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

type LoanReceiptProps = {
  record: BorrowRecord;
  mode: "reservation" | "walk-in";
  onCheckoutAnother: () => void;
};

const LoanReceipt = ({
  record,
  mode,
  onCheckoutAnother,
}: LoanReceiptProps) => {
  const { user } = useAuth();
  const isReservation = mode === "reservation";
  const processedByName =
    `${user?.name ?? ""} ${user?.lastName ?? ""}`.trim() || "Library staff";
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCopyReceipt = async () => {
    try {
      await navigator.clipboard.writeText(record.receiptId);
      toast.success("Receipt ID copied.");
    } catch {
      toast.error("Could not copy the receipt ID.");
    }
  };

  const handleDownloadReceipt = async () => {
    setIsDownloading(true);

    try {
      const { downloadLoanReceiptPdf } = await import(
        "@/lib/pdf/loanReceiptPdf"
      );
      await downloadLoanReceiptPdf({ record, mode, processedByName });
      toast.success("Loan receipt PDF downloaded.");
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Please try again.";
      toast.error(`Unable to download loan receipt: ${message}`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="rounded-lg border border-status-returned/25 bg-status-returned/10 p-6 shadow-sm">
      <div className="flex items-start gap-4 border-b border-status-returned/25 pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-status-returned">
          <CheckCircle2 className="h-6 w-6 text-white" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-ink">
            {isReservation ? "Reservation fulfilled" : "Walk-in loan created"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isReservation
              ? "The pickup pass was used and the loan now appears in Borrowed Books."
              : "The walk-in loan now appears in Borrowed Books. No pickup reservation was created or used."}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Receipt ID
        </p>
        <div className="mt-1 flex items-center gap-2">
          <code className="min-w-0 flex-1 rounded bg-card p-3 font-mono text-sm break-all text-ink">
            {record.receiptId}
          </code>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Copy receipt ID"
            className="shrink-0"
            onClick={handleCopyReceipt}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row">
        <img
          src={record.book.coverUrl}
          alt={record.book.title}
          className="h-40 w-28 rounded object-cover shadow-sm"
        />

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-ink">
            {record.book.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{record.book.author}</p>

          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Borrower
              </p>
              <p className="mt-1 text-ink">
                {record.user.name} {record.user.lastName}
              </p>
              <p className="font-mono text-muted-foreground">
                {record.user.universityId}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Processed by
              </p>
              <p className="mt-1 text-ink">{processedByName}</p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Borrowed
              </p>
              <p className="mt-1 text-ink">
                {formatDate(record.borrowDate)}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Due
              </p>
              <p className="mt-1 text-ink">
                {formatDate(record.dueDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-status-returned/25 pt-4">
        <Button type="button" onClick={onCheckoutAnother}>
          Check out another
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={isDownloading}
          onClick={handleDownloadReceipt}
        >
          {isDownloading ? (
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

        {isReservation && record.borrowingRequestId && (
          <Button variant="outline" asChild>
            <Link
              to={`/admin/borrowing-requests/${record.borrowingRequestId}`}
            >
              Request #{record.borrowingRequestId}
            </Link>
          </Button>
        )}

        <Button variant="outline" asChild>
          <Link to="/admin/borrowed-books">Borrowed books</Link>
        </Button>
      </div>
    </div>
  );
};

export default LoanReceipt;
