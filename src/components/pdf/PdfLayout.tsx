import { pdfStyles } from "@/lib/pdf/theme";
import { Document, Image, Page, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";

type PdfLayoutProps = {
  title: string;
  reference: string;
  badge: string;
  footerNote: string;
  logoDataUrl: string | null;
  children: ReactNode;
};

const PdfLayout = ({
  title,
  reference,
  badge,
  footerNote,
  logoDataUrl,
  children,
}: PdfLayoutProps) => {
  return (
    <Document title={`${title} - ${reference}`} author="LibraryMS" creator="LibraryMS">
      <Page size="A4" style={pdfStyles.page}>
        <View style={pdfStyles.header}>
          <View style={pdfStyles.headerTop}>
            <View style={pdfStyles.brand}>
              {logoDataUrl && (
                <View style={pdfStyles.logoFrame}>
                  <Image src={logoDataUrl} style={pdfStyles.logo} />
                </View>
              )}
              <Text style={pdfStyles.brandName}>LibraryMS</Text>
            </View>

            <View style={pdfStyles.badge}>
              <Text style={pdfStyles.badgeText}>{badge}</Text>
            </View>
          </View>

          <Text style={pdfStyles.title}>{title}</Text>
          <Text style={pdfStyles.reference}>{reference}</Text>
        </View>

        <View style={pdfStyles.body}>{children}</View>

        <View style={pdfStyles.footer}>
          <Text style={pdfStyles.footerText}>LibraryMS</Text>
          <Text style={pdfStyles.footerNote}>{footerNote}</Text>
        </View>
      </Page>
    </Document>
  );
};

export default PdfLayout;
