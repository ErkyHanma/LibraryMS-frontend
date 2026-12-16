import LoanReceiptDocument from "@/components/pdf/LoanReceiptDocument";
import type { BorrowRecord } from "@/types";
import { downloadPdf } from "./downloadPdf";
import { loadImageDataUrl } from "./images";

type LoanReceiptPdfInput = {
  record: BorrowRecord;
  mode: "reservation" | "walk-in";
  processedByName: string;
};

export async function downloadLoanReceiptPdf({
  record,
  mode,
  processedByName,
}: LoanReceiptPdfInput) {
  const [logoDataUrl, coverDataUrl] = await Promise.all([
    loadImageDataUrl("/images/Logo.png"),
    loadImageDataUrl(record.book.coverUrl),
  ]);

  await downloadPdf(
    <LoanReceiptDocument
      record={record}
      mode={mode}
      processedByName={processedByName}
      logoDataUrl={logoDataUrl}
      coverDataUrl={coverDataUrl}
    />,
    `LibraryMS-Loan-Receipt-${record.receiptId}.pdf`,
  );
}
