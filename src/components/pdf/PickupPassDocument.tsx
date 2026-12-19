import { formatDate, formatDateTime } from "@/lib/utils";
import { pdfStyles } from "@/lib/pdf/theme";
import type { BorrowingRequestDto, PickupPassDto } from "@/types";
import { Text, View } from "@react-pdf/renderer";
import BookSummary from "./BookSummary";
import PdfLayout from "./PdfLayout";

type PickupPassDocumentProps = {
  request: BorrowingRequestDto;
  pickupPass: PickupPassDto;
  logoDataUrl: string | null;
  coverDataUrl: string | null;
};

const PickupPassDocument = ({
  request,
  pickupPass,
  logoDataUrl,
  coverDataUrl,
}: PickupPassDocumentProps) => {
  const member = request.user;
  const memberName = member
    ? `${member.name} ${member.lastName}`.trim()
    : "Member details unavailable";
  const universityId = member?.universityId ?? "Unavailable";
  const deadlineDate = pickupPass.expiresAt
    ? formatDate(pickupPass.expiresAt)
    : "Unavailable";
  const deadlineTime = pickupPass.expiresAt
    ? formatDateTime(pickupPass.expiresAt)
    : "";

  const tokenGroups = pickupPass.token?.match(/.{1,4}/g) ?? [];
  const tokenLines: string[] = [];

  for (let index = 0; index < tokenGroups.length; index += 6) {
    tokenLines.push(tokenGroups.slice(index, index + 6).join(" "));
  }

  return (
    <PdfLayout
      title="Pickup Pass"
      reference={`Request #${request.borrowingRequestId}`}
      badge="Approved"
      footerNote="Verify details in LibraryMS at the counter"
      logoDataUrl={logoDataUrl}
    >
      <BookSummary book={request.book} coverDataUrl={coverDataUrl} />

      <View style={pdfStyles.detailsRow}>
        <View style={[pdfStyles.detailCard, pdfStyles.detailCardSpacer]}>
          <Text style={pdfStyles.detailLabel}>MEMBER</Text>
          <Text style={pdfStyles.detailValue}>{memberName}</Text>
          <Text style={pdfStyles.detailHint}>
            University ID: {universityId}
          </Text>
        </View>

        <View style={pdfStyles.detailCard}>
          <Text style={pdfStyles.detailLabel}>PICKUP DEADLINE</Text>
          <Text style={pdfStyles.detailValuePrimary}>{deadlineDate}</Text>
          {deadlineTime && (
            <Text style={pdfStyles.detailHint}>by {deadlineTime}</Text>
          )}
        </View>
      </View>

      <View style={pdfStyles.codePanel}>
        <View style={pdfStyles.codeHeader}>
          <Text style={pdfStyles.codeLabel}>PICKUP TOKEN</Text>
          <Text style={pdfStyles.codeHint}>Share this code at the counter</Text>
        </View>
        <Text style={pdfStyles.tokenValue}>{tokenLines.join("\n")}</Text>
      </View>

      <View style={pdfStyles.notesPanel}>
        <Text style={pdfStyles.notesTitle}>IMPORTANT</Text>
        <View style={pdfStyles.noteRow}>
          <View style={pdfStyles.noteDot} />
          <Text style={pdfStyles.noteText}>
            Single use. Valid until the pickup deadline shown.
          </Text>
        </View>
        <View style={pdfStyles.noteRow}>
          <View style={pdfStyles.noteDot} />
          <Text style={pdfStyles.noteText}>
            Not valid if the request was cancelled or has expired.
          </Text>
        </View>
      </View>
    </PdfLayout>
  );
};

export default PickupPassDocument;
