import { Font, pdf } from "@react-pdf/renderer";
import type { DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import jostRegular from "@/assets/fonts/jost-latin-400-normal.woff?url";
import jostMedium from "@/assets/fonts/jost-latin-500-normal.woff?url";
import jostSemiBold from "@/assets/fonts/jost-latin-600-normal.woff?url";
import jostBold from "@/assets/fonts/jost-latin-700-normal.woff?url";

Font.register({
  family: "Jost",
  fonts: [
    { src: jostRegular, fontWeight: 400 },
    { src: jostMedium, fontWeight: 500 },
    { src: jostSemiBold, fontWeight: 600 },
    { src: jostBold, fontWeight: 700 },
  ],
});

export async function downloadPdf(
  element: ReactElement<DocumentProps>,
  fileName: string,
) {
  const blob = await pdf(element).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
