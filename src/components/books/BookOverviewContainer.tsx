import { useGetBooksSuspense } from "@/services/books/queries";
import BookOverview from "./BookOverview";

const BookOverviewContainer = () => {
  const { data } = useGetBooksSuspense("", { order: "desc", limit: 1 });
  const book = data.data[0];

  if (!book) return null;

  return <BookOverview book={book} isHome={true} />;
};

export default BookOverviewContainer;
