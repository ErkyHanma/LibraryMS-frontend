import PickupPassDocument from "@/components/pdf/PickupPassDocument";
import type { BorrowingRequestDto, PickupPassDto } from "@/types";
import { downloadPdf } from "./downloadPdf";
import { loadImageDataUrl } from "./images";

export async function downloadPickupPassPdf(
  request: BorrowingRequestDto,
  pickupPass: PickupPassDto,
) {
  const [logoDataUrl, coverDataUrl] = await Promise.all([
    loadImageDataUrl("/images/Logo.png"),
    loadImageDataUrl(request.book?.coverUrl),
  ]);

  await downloadPdf(
    <PickupPassDocument
      request={request}
      pickupPass={pickupPass}
      logoDataUrl={logoDataUrl}
      coverDataUrl={coverDataUrl}
    />,
    `LibraryMS-Pickup-Pass-Request-${request.borrowingRequestId}.pdf`,
  );
}
