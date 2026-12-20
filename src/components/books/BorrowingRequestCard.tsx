import { formatDate } from "@/lib/utils";
import type { BorrowingRequestDto } from "@/types";
import { BookOpen, Calendar, ChevronRight } from "lucide-react";
import BorrowingRequestStatusBadge from "./BorrowingRequestStatusBadge";

type BorrowingRequestCardProps = {
  request: BorrowingRequestDto;
  onSelect: (request: BorrowingRequestDto) => void;
};

const BorrowingRequestCard = ({
  request,
  onSelect,
}: BorrowingRequestCardProps) => {
  const book = request.book;

  return (
    <button
      type="button"
      onClick={() => onSelect(request)}
      className="flex w-full cursor-pointer items-start gap-4 px-6 py-4 text-left transition-colors hover:bg-muted/40"
    >
      {book ? (
        <img
          src={book.coverUrl}
          alt={book.title}
          className="h-24 w-16 rounded object-cover shadow-sm"
        />
      ) : (
        <div className="flex h-24 w-16 items-center justify-center rounded bg-muted text-muted-foreground">
          <BookOpen className="h-6 w-6" />
        </div>
      )}

      <div className="flex flex-1 items-start justify-between gap-4">
        <div>
          <h4 className="font-semibold text-ink">
            {book?.title ?? "Unknown book"}
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">
            {book
              ? `${book.author} • ${book.categories[0]?.name ?? "Uncategorized"}`
              : "Book details unavailable"}
          </p>
          <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            Requested: {formatDate(request.requestedAt)}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <BorrowingRequestStatusBadge status={request.status} />
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </button>
  );
};

export default BorrowingRequestCard;
