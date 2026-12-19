import { useGetBooksSuspense } from "@/services/books/queries";
import BookList from "./BookList";

const BookListFeaturedContainer = ({ title }: { title: string }) => {
  const { data: books } = useGetBooksSuspense("", { order: "desc" });

  if (!books || books.data.length === 0) {
    return null;
  }

  return <BookList title={title} books={books.data} />;
};

export default BookListFeaturedContainer;
