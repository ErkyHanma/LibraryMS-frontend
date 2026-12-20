import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { checkoutBorrowingRequest } from "@/services/admin/api";
import { ApiError } from "@/services/apiError";
import type { BorrowRecord } from "@/types";
import { useEffect, useState, type FormEvent } from "react";

type ScanPickupPassDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (record: BorrowRecord) => void;
};

function getCheckoutErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Could not reach the server. Try again.";
  }

  if (error.status === 401) {
    return "Your session expired. Sign in again.";
  }

  if (error.status === 403) {
    return error.message;
  }

  if (error.status === 409) {
    return error.message;
  }

  if (error.status === 400 || error.status === 404) {
    return "No active pickup pass matches this token. It may already be used, revoked, or expired.";
  }

  return "Could not reach the server. Try again.";
}

const ScanPickupPassDialog = ({
  open,
  onOpenChange,
  onSuccess,
}: ScanPickupPassDialogProps) => {
  const [token, setToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      return;
    }

    setToken("");
    setError(null);
    setIsSubmitting(false);
  }, [open]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedToken = token.trim();

    if (!trimmedToken) {
      setError("Enter the pickup pass token shown by the member.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const record = await checkoutBorrowingRequest({ token: trimmedToken });
      onOpenChange(false);
      onSuccess(record);
    } catch (checkoutError) {
      setError(getCheckoutErrorMessage(checkoutError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Scan pickup pass</DialogTitle>
          <DialogDescription>
            Scan or paste the member's pickup pass. The reservation is checked
            out immediately.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Label htmlFor="pickup-token">Pickup pass token</Label>
          <Input
            id="pickup-token"
            autoFocus
            autoComplete="off"
            spellCheck={false}
            maxLength={500}
            value={token}
            onChange={(event) => setToken(event.target.value)}
            disabled={isSubmitting}
            placeholder="Paste the token or scan the pass"
            className="mt-2 h-12 font-mono"
          />

          <p className="mt-2 text-xs text-muted-foreground">
            A scanner's Enter key submits immediately.
          </p>

          {error && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {error}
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
              "Check out reservation"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ScanPickupPassDialog;
