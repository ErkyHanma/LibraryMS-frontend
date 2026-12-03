import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { formatDate } from "@/lib/utils";
import { checkoutBorrowingRequest } from "@/services/admin/api";
import { invalidateCheckoutQueries } from "@/services/admin/queryInvalidation";
import { ApiError } from "@/services/apiError";
import type { BorrowRecord } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Copy, ScanLine } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

type CheckoutState =
  | { phase: "idle"; token: string }
  | { phase: "submitting"; token: string }
  | { phase: "success"; record: BorrowRecord }
  | { phase: "error"; token: string; message: string };

function getCheckoutErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Could not reach the server. Try again.";
  }

  if (error.status === 401 || error.status === 403) {
    return "Your session expired or you do not have permission.";
  }

  if (error.status === 409) {
    return error.message;
  }

  if (error.status === 400 || error.status === 404) {
    return "No active pickup pass matches this token. It may already be used, revoked or expired.";
  }

  return "Could not reach the server. Try again.";
}

const Checkout = () => {
  const queryClient = useQueryClient();
  const [state, setState] = useState<CheckoutState>({
    phase: "idle",
    token: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (state.phase === "success" || state.phase === "submitting") {
      return;
    }

    const token = state.token.trim();

    if (!token) {
      setState({
        phase: "error",
        token: "",
        message: "Enter the pickup pass token shown by the student.",
      });
      return;
    }

    setState({ phase: "submitting", token });

    try {
      const record = await checkoutBorrowingRequest({ token });
      invalidateCheckoutQueries(queryClient);
      setState({ phase: "success", record });
    } catch (error) {
      setState({
        phase: "error",
        token,
        message: getCheckoutErrorMessage(error),
      });
    }
  };

  const handleCopyReceipt = async (receiptId: string) => {
    try {
      await navigator.clipboard.writeText(receiptId);
      toast.success("Receipt ID copied.");
    } catch {
      toast.error("Could not copy the receipt ID.");
    }
  };

  const successRecord = state.phase === "success" ? state.record : null;
  const token = state.phase === "success" ? "" : state.token;
  const isSubmitting = state.phase === "submitting";
  const errorMessage = state.phase === "error" ? state.message : null;

  return (
    <div className="min-h-screen w-full pt-20 pb-8 md:pt-4">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900">Checkout</h1>
        <p className="text-sm text-gray-600">
          Turn an approved reservation into a loan by entering the student's
          pickup pass token.
        </p>
      </div>

      <div className="max-w-2xl">
        {successRecord ? (
          <div className="rounded-lg border border-green-200 bg-green-50 p-6 shadow-sm">
            <div className="flex items-start gap-4 border-b border-green-200 pb-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-800">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Book checked out
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  The reservation is now fulfilled and the loan appears in
                  Borrowed Books.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                Receipt ID
              </p>
              <div className="mt-1 flex items-center gap-2">
                <code className="min-w-0 flex-1 rounded bg-white p-3 font-mono text-sm break-all text-gray-900">
                  {successRecord.receiptId}
                </code>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Copy receipt ID"
                  className="shrink-0"
                  onClick={() => handleCopyReceipt(successRecord.receiptId)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row">
              <img
                src={successRecord.book.coverUrl}
                alt={successRecord.book.title}
                className="h-40 w-28 rounded object-cover shadow-sm"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold text-gray-900">
                  {successRecord.book.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {successRecord.book.author}
                </p>

                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                      Borrower
                    </p>
                    <p className="mt-1 text-gray-900">
                      {successRecord.user.name} {successRecord.user.lastName}
                    </p>
                    <p className="font-mono text-gray-500">
                      {successRecord.user.universityId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                      Borrowed
                    </p>
                    <p className="mt-1 text-gray-900">
                      {formatDate(successRecord.borrowDate)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                      Due
                    </p>
                    <p className="mt-1 text-gray-900">
                      {formatDate(successRecord.dueDate)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-green-200 pt-4">
              <Button
                type="button"
                onClick={() => setState({ phase: "idle", token: "" })}
              >
                Check out another
              </Button>

              {successRecord.borrowingRequestId && (
                <Button variant="outline" asChild>
                  <Link
                    to={`/admin/borrowing-requests/${successRecord.borrowingRequestId}`}
                  >
                    Request #{successRecord.borrowingRequestId}
                  </Link>
                </Button>
              )}

              <Button variant="outline" asChild>
                <Link to="/admin/borrowed-books">Borrowed books</Link>
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
              <ScanLine className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-bold text-gray-900">
                Scan or enter pickup pass
              </h2>
            </div>

            <Label htmlFor="pickup-token">Pickup pass token</Label>
            <Input
              id="pickup-token"
              autoFocus
              autoComplete="off"
              spellCheck={false}
              maxLength={500}
              value={token}
              onChange={(event) =>
                setState({ phase: "idle", token: event.target.value })
              }
              disabled={isSubmitting}
              placeholder="Paste the token or scan the pass"
              className="mt-2 h-12 font-mono"
            />

            <p className="mt-2 text-xs text-gray-500">
              A scanner's Enter key submits immediately.
            </p>

            {errorMessage && (
              <p role="alert" className="mt-4 text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full"
            >
              {isSubmitting ? (
                <>
                  <Spinner className="size-4" />
                  Checking out...
                </>
              ) : (
                "Check out book"
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Checkout;
