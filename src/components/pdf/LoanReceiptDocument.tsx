import { formatDate } from "@/lib/utils";
import { pdfStyles } from "@/lib/pdf/theme";
import type { BorrowRecord } from "@/types";
import { Text, View } from "@react-pdf/renderer";
import BookSummary from "./BookSummary";
import PdfLayout from "./PdfLayout";

type LoanReceiptDocumentProps = {
  record: BorrowRecord;
  mode: "reservation" | "walk-in";
  processedByName: string;
  logoDataUrl: string | null;
  coverDataUrl: string | null;
};

const LoanReceiptDocument = ({
  record,
  mode,
  processedByName,
  logoDataUrl,
  coverDataUrl,
}: LoanReceiptDocumentProps) => {
  const statusLabel =
    mode === "reservation" ? "Reservation fulfilled" : "Walk-in loan created";
  const footerNote =
    mode === "reservation"
      ? "Reservation fulfilled using a verified pickup pass"
      : "Walk-in loan • No pickup reservation used";

  return (
    <PdfLayout
      title="Loan Receipt"
      reference={`Loan record #${record.borrowRecordId}`}
      badge={statusLabel}
      footerNote={footerNote}
      logoDataUrl={logoDataUrl}
    >
      <BookSummary book={record.book} coverDataUrl={coverDataUrl} />

      <View style={pdfStyles.codePanel}>
        <View style={pdfStyles.codeHeader}>
          <Text style={pdfStyles.codeLabel}>RECEIPT ID</Text>
          <Text style={pdfStyles.codeHint}>
            Keep for returns and verification
          </Text>
        </View>
        <Text style={pdfStyles.receiptIdValue}>{record.receiptId}</Text>
      </View>

      <View style={pdfStyles.detailsRow}>
        <View style={[pdfStyles.detailCard, pdfStyles.detailCardSpacer]}>
          <Text style={pdfStyles.detailLabel}>BORROWER</Text>
          <Text style={pdfStyles.detailValue}>
            {record.user.name} {record.user.lastName}
          </Text>
          <Text style={pdfStyles.detailHint}>
            University ID: {record.user.universityId}
          </Text>
        </View>

        <View style={pdfStyles.detailCard}>
          <Text style={pdfStyles.detailLabel}>PROCESSED BY</Text>
          <Text style={pdfStyles.detailValue}>{processedByName}</Text>
        </View>
      </View>

      <View style={pdfStyles.detailsRow}>
        <View style={[pdfStyles.detailCard, pdfStyles.detailCardSpacer]}>
          <Text style={pdfStyles.detailLabel}>BORROWED</Text>
          <Text style={pdfStyles.detailValue}>
            {formatDate(record.borrowDate)}
          </Text>
        </View>

        <View style={pdfStyles.detailCard}>
          <Text style={pdfStyles.detailLabel}>DUE</Text>
          <Text style={pdfStyles.detailValuePrimary}>
            {formatDate(record.dueDate)}
          </Text>
        </View>
      </View>
    </PdfLayout>
  );
};

export default LoanReceiptDocument;
