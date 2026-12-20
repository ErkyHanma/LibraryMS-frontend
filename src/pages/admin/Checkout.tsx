import LoanReceipt from "@/components/admin/LoanReceipt";
import ReceiptVerification from "@/components/admin/ReceiptVerification";
import ScanPickupPassDialog from "@/components/admin/ScanPickupPassDialog";
import WalkInCheckout from "@/components/admin/WalkInCheckout";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { BorrowRecord } from "@/types";
import { ReceiptText, ScanLine } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

type CheckoutResult = {
  record: BorrowRecord;
  mode: "reservation" | "walk-in";
};

const Checkout = () => {
  const { user } = useAuth();
  const canVerifyReceipt = user?.role.toUpperCase() === "ADMIN";
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [isScanOpen, setIsScanOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);

  if (result) {
    return (
      <div className="min-h-screen w-full pt-20 pb-8 md:pt-4">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-ink">Checkout</h1>
          <p className="text-sm text-muted-foreground">The loan is complete.</p>
        </div>

        <div className="max-w-3xl">
          <LoanReceipt
            record={result.record}
            mode={result.mode}
            onCheckoutAnother={() => setResult(null)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full pt-20 pb-8 md:pt-4">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-ink">Checkout</h1>
          <p className="text-sm text-muted-foreground">
            Check out a walk-in loan or scan a pickup pass.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={() => setIsScanOpen(true)}>
            <ScanLine className="h-4 w-4" />
            Scan pickup pass
          </Button>

          {canVerifyReceipt && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsVerifyOpen(true)}
            >
              <ReceiptText className="h-4 w-4" />
              Verify receipt
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-3xl">
        <WalkInCheckout
          onSuccess={(record) => setResult({ record, mode: "walk-in" })}
        />
      </div>

      <ScanPickupPassDialog
        open={isScanOpen}
        onOpenChange={setIsScanOpen}
        onSuccess={(record) => setResult({ record, mode: "reservation" })}
      />

      {canVerifyReceipt && (
        <Dialog open={isVerifyOpen} onOpenChange={setIsVerifyOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Verify receipt</DialogTitle>
            </DialogHeader>
            <ReceiptVerification />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Checkout;
