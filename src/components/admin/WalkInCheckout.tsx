import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { LOAN_PERIOD_DAYS } from "@/constants";
import { useAuth } from "@/contexts/AuthContext";
import useDebounce from "@/hooks/useDebounce";
import { formatDate } from "@/lib/utils";
import { useCheckoutWalkIn } from "@/services/admin/mutations";
import { useGetBooks, useGetUsers } from "@/services/admin/queries";
import { ApiError } from "@/services/apiError";
import type { Book, BorrowRecord, MemberSearchResult } from "@/types";
import { CalendarDays, UserRound } from "lucide-react";
import { useState } from "react";

type WalkInCheckoutProps = {
  onSuccess: (record: BorrowRecord) => void;
};

function getWalkInErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Could not reach the server. Try again.";
  }

  if (error.status === 401) {
    return "Your session expired. Sign in again.";
  }

  if (
    error.status === 400 ||
    error.status === 403 ||
    error.status === 404 ||
    error.status === 409 ||
    error.status === 422
  ) {
    return error.message;
  }

  return "Could not reach the server. Try again.";
}

const WalkInCheckout = ({ onSuccess }: WalkInCheckoutProps) => {
  const { user } = useAuth();
  const isLibrarian = user?.role.toUpperCase() === "LIBRARIAN";
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<MemberSearchResult | null>(null);
  const [bookSearch, setBookSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const debouncedMemberSearch = useDebounce(memberSearch, 350);
  const debouncedBookSearch = useDebounce(bookSearch, 350);

  const memberQuery = useGetUsers(debouncedMemberSearch, {
    status: "Approved",
    limit: 20,
    page: 1,
  });
  const bookQuery = useGetBooks(debouncedBookSearch, {
    isAvailable: true,
    limit: 20,
    page: 1,
  });

  const { mutate: checkoutWalkIn, isPending } = useCheckoutWalkIn();

  const members: MemberSearchResult[] = memberQuery.data?.data ?? [];
  const books: Book[] = bookQuery.data?.data ?? [];

  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(today.getDate() + LOAN_PERIOD_DAYS);

  const staffName =
    `${user?.name ?? ""} ${user?.lastName ?? ""}`.trim() || "Library staff";

  const canSubmit = Boolean(selectedMember && selectedBook) && !isPending;

  const handleMemberChange = (member: MemberSearchResult | null) => {
    setSelectedMember(member);
    setMemberSearch("");
    setError(null);
  };

  const handleBookChange = (book: Book | null) => {
    setSelectedBook(book);
    setBookSearch("");
    setError(null);
  };

  const handleConfirm = () => {
    if (!selectedMember || !selectedBook) {
      setError("Select an approved member and an available book.");
      return;
    }

    setError(null);

    checkoutWalkIn(
      { userId: selectedMember.id, bookId: selectedBook.bookId },
      {
        onSuccess: (record) => {
          setIsConfirmOpen(false);
          onSuccess(record);
        },
        onError: (checkoutError) => {
          setIsConfirmOpen(false);
          setError(getWalkInErrorMessage(checkoutError));
        },
      },
    );
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
        <UserRound className="h-5 w-5 text-muted-foreground" />
        <div>
          <h2 className="text-lg font-bold text-ink">
            Walk-in checkout
          </h2>
          <p className="text-sm text-muted-foreground">
            For a member at the counter without an approved pickup reservation.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <div>
          <Label htmlFor="walk-in-member">Member</Label>
          <Combobox
            items={members}
            value={selectedMember}
              onValueChange={(value) =>
              handleMemberChange(value as MemberSearchResult | null)
            }
            itemToStringLabel={(member: MemberSearchResult) =>
              `${member.name} ${member.lastName}`
            }
            isItemEqualToValue={(item: MemberSearchResult, value: MemberSearchResult) =>
              item.id === value.id
            }
            filter={null}
            onInputValueChange={(value, details) => {
              if (details.reason === "item-press") {
                return;
              }

              setMemberSearch(value);
            }}
          >
            <ComboboxInput
              id="walk-in-member"
              placeholder={
                isLibrarian
                  ? "Search approved members by name or university ID"
                  : "Search approved members by name, university ID, or email"
              }
              showClear={Boolean(selectedMember)}
              className="mt-2 w-full"
            />
            <ComboboxContent>
              {memberQuery.isFetching ? (
                <div className="p-3 text-sm text-muted-foreground">Searching...</div>
              ) : (
                <ComboboxEmpty>No approved members found.</ComboboxEmpty>
              )}
              <ComboboxList>
                {(member: MemberSearchResult) => (
                  <ComboboxItem key={member.id} value={member}>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">
                        {member.name} {member.lastName}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                          {member.universityId}
                          {"email" in member && member.email ? ` · ${member.email}` : ""}
                      </span>
                    </div>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          {selectedMember && (
            <div className="mt-2 rounded-md bg-muted/40 p-3 text-sm">
              <p className="font-medium text-ink">
                {selectedMember.name} {selectedMember.lastName}
              </p>
              <p className="text-muted-foreground">
                {selectedMember.universityId}
                {"email" in selectedMember && selectedMember.email
                  ? ` · ${selectedMember.email}`
                  : ""}
              </p>
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="walk-in-book">Book</Label>
          <Combobox
            items={books}
            value={selectedBook}
            onValueChange={(value) => handleBookChange(value as Book | null)}
            itemToStringLabel={(book: Book) => book.title}
            isItemEqualToValue={(item: Book, value: Book) =>
              item.bookId === value.bookId
            }
            filter={null}
            onInputValueChange={(value, details) => {
              if (details.reason === "item-press") {
                return;
              }

              setBookSearch(value);
            }}
          >
            <ComboboxInput
              id="walk-in-book"
              placeholder="Search available books by title or author"
              showClear={Boolean(selectedBook)}
              className="mt-2 w-full"
            />
            <ComboboxContent>
              {bookQuery.isFetching ? (
                <div className="p-3 text-sm text-muted-foreground">Searching...</div>
              ) : (
                <ComboboxEmpty>No available books found.</ComboboxEmpty>
              )}
              <ComboboxList>
                {(book: Book) => (
                  <ComboboxItem key={book.bookId} value={book}>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{book.title}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {book.author} · {book.availableCopies} available
                      </span>
                    </div>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          {selectedBook && (
            <div className="mt-2 rounded-md bg-muted/40 p-3 text-sm">
              <p className="font-medium text-ink">{selectedBook.title}</p>
              <p className="text-muted-foreground">
                {selectedBook.author} · {selectedBook.availableCopies} available
              </p>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-border bg-muted/40 p-4">
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Loan date
              </p>
              <p className="mt-1 flex items-center gap-2 text-ink">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                {formatDate(today)}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Due date
              </p>
              <p className="mt-1 flex items-center gap-2 text-ink">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                {formatDate(dueDate)}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Processed by
              </p>
              <p className="mt-1 text-ink">{staffName}</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            This creates a walk-in loan. No pickup reservation will be created
            or used.
          </p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
          <DialogTrigger asChild>
            <Button type="button" disabled={!canSubmit} className="w-full">
              Confirm walk-in checkout
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Confirm walk-in checkout</DialogTitle>
              <DialogDescription>
                Check out "{selectedBook?.title}" to {selectedMember?.name}{" "}
                {selectedMember?.lastName}? The due date is{" "}
                {formatDate(dueDate)}.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" disabled={isPending}>
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="button"
                disabled={isPending}
                onClick={handleConfirm}
              >
                {isPending ? (
                  <>
                    <Spinner className="size-4" />
                    Checking out...
                  </>
                ) : (
                  "Confirm checkout"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default WalkInCheckout;
