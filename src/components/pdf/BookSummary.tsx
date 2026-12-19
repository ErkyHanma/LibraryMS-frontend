import { pdfStyles } from "@/lib/pdf/theme";
import { GetYear } from "@/lib/utils";
import type { Book } from "@/types";
import { Image, Text, View } from "@react-pdf/renderer";

type BookSummaryProps = {
  book: Book | null;
  coverDataUrl: string | null;
};

const BookSummary = ({ book, coverDataUrl }: BookSummaryProps) => {
  if (!book) {
    return (
      <View style={pdfStyles.bookCard}>
        <View style={pdfStyles.coverPlaceholder}>
          <Text style={pdfStyles.coverPlaceholderMark}>LM</Text>
        </View>
        <View style={pdfStyles.bookDetails}>
          <Text style={pdfStyles.bookTitle}>Book details unavailable</Text>
          <Text style={pdfStyles.bookAuthor}>
            This record is missing its catalog information.
          </Text>
        </View>
      </View>
    );
  }

  const categories = book.categories ?? [];
  const year = book.publishDate ? GetYear(book.publishDate) : "";
  const hasPages = book.pages > 0;
  const initial = book.title.trim().charAt(0).toUpperCase() || "B";

  return (
    <View style={pdfStyles.bookCard}>
      {coverDataUrl ? (
        <Image src={coverDataUrl} style={pdfStyles.cover} />
      ) : (
        <View style={pdfStyles.coverPlaceholder}>
          <Text style={pdfStyles.coverPlaceholderMark}>{initial}</Text>
          <Text style={pdfStyles.coverPlaceholderLabel}>NO COVER</Text>
        </View>
      )}

      <View style={pdfStyles.bookDetails}>
        {categories.length > 0 && (
          <View style={pdfStyles.chipRow}>
            {categories.map((category) => (
              <View key={category.categoryId} style={pdfStyles.chip}>
                <Text style={pdfStyles.chipText}>{category.name}</Text>
              </View>
            ))}
          </View>
        )}

        <Text style={pdfStyles.bookTitle}>{book.title}</Text>
        <Text style={pdfStyles.bookAuthor}>by {book.author}</Text>

        {(hasPages || year) && (
          <View style={pdfStyles.bookMetaRow}>
            {hasPages && (
              <Text style={pdfStyles.bookMeta}>
                {book.pages} {book.pages === 1 ? "page" : "pages"}
              </Text>
            )}
            {hasPages && year && (
              <Text style={pdfStyles.metaDivider}>•</Text>
            )}
            {year && <Text style={pdfStyles.bookMeta}>{year}</Text>}
          </View>
        )}
      </View>
    </View>
  );
};

export default BookSummary;
