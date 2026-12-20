import BackButton from "@/components/admin/BackButton";
import BorrowingRequestActions from "@/components/admin/BorrowingRequestActions";
import UserAvatar from "@/components/shared/UserAvatar";
import { Spinner } from "@/components/ui/spinner";
import { BORROWING_REQUEST_STATUS_STYLES } from "@/constants";
import { cn, formatDate, formatDateTime } from "@/lib/utils";
import { useGetBorrowingRequestById } from "@/services/admin/queries";
import { BookOpen, Calendar, IdCard, Shield, User } from "lucide-react";
import { useParams } from "react-router";

const BorrowingRequestDetail = () => {
  const { id } = useParams();
  const { data, isFetching } = useGetBorrowingRequestById(
    parseInt(id ?? "0", 10),
  );

  if (isFetching) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner className="size-10" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen w-full pt-20 pb-8 lg:pt-8">
        <div className="mx-auto max-w-7xl px-4">
          <BackButton
            to="/admin/borrowing-requests"
            label="Back to list"
            variant="ghost"
          />
          <div className="mt-8 text-center">
            <p className="text-muted-foreground">Request not found</p>
          </div>
        </div>
      </div>
    );
  }

  const {
    borrowingRequestId,
    book,
    user,
    status,
    requestedAt,
    reviewedAt,
    reviewedBy,
    pickupExpiresAt,
    rejectionReason,
    cancelledAt,
  } = data;

  const statusStyle = BORROWING_REQUEST_STATUS_STYLES[status];

  return (
    <div className="min-h-screen w-full pt-20 pb-8 lg:pt-8">
      <div className="mx-auto max-w-7xl px-4">
        <BackButton
          to="/admin/borrowing-requests"
          label="Back to list"
          variant="ghost"
        />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-ink">
              Request #{borrowingRequestId}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Requested {formatDate(requestedAt)}
            </p>
          </div>
          <span
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold md:px-6 md:text-lg",
              statusStyle.bg,
              statusStyle.text,
            )}
          >
            {status}
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="min-w-0 rounded-lg border border-border bg-card p-6 shadow-sm lg:flex-2">
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                <BookOpen className="h-6 w-6 text-muted-foreground" />
                <h2 className="text-lg font-bold text-ink">
                  Book Information
                </h2>
              </div>

              {book ? (
                <div className="flex flex-col gap-5 sm:flex-row">
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="h-48 w-32 rounded object-cover shadow-sm"
                  />

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {book.categories
                        .map((category) => category.name)
                        .join(", ")}
                    </p>

                    <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Pages
                        </p>
                        <p className="mt-1 text-ink">{book.pages}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Published
                        </p>
                        <p className="mt-1 text-ink">
                          {formatDate(book.publishDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Total Copies
                        </p>
                        <p className="mt-1 text-ink">{book.totalCopies}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Available Copies
                        </p>
                        <p className="mt-1 text-ink">
                          {book.availableCopies}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Book details are unavailable.
                </p>
              )}

              {book && (
                <div className="mt-6 grid gap-6 border-t border-border pt-6 text-sm md:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Description
                    </p>
                    <p className="mt-2 leading-relaxed text-ink">
                      {book.description}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Summary
                    </p>
                    <p className="mt-2 leading-relaxed text-ink">
                      {book.summary}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                  <IdCard className="h-6 w-6 text-muted-foreground" />
                  <h2 className="text-lg font-bold text-ink">
                    Requester Information
                  </h2>
                </div>

                {user ? (
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 border-b border-border pb-4">
                      <UserAvatar
                        width={56}
                        height={56}
                        textSize={22}
                        fullname={`${user.name} ${user.lastName}`}
                      />
                      <div>
                        <p className="text-base font-semibold text-ink">
                          {user.name} {user.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {user.universityId}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-5">
                      <div className="flex items-start gap-3">
                        <User className="mt-1 h-5 w-5 text-muted-foreground" />
                        <div className="flex flex-col">
                          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                            University ID
                          </p>
                          <p className="mt-1 font-mono text-ink">
                            {user.universityId}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Requester details are unavailable.
                  </p>
                )}
              </div>

              {rejectionReason && (
                <div className="rounded-lg border border-destructive/25 bg-destructive/5 p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                      <span className="text-sm font-bold text-destructive">!</span>
                    </div>
                    <h2 className="text-lg font-bold text-destructive">
                      Rejection Reason
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-destructive">
                    {rejectionReason}
                  </p>
                </div>
              )}

              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <h2 className="text-lg font-bold text-ink">
                    Request Details
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Request ID
                    </p>
                    <p className="mt-1 font-mono font-bold text-ink">
                      #{borrowingRequestId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Requested On
                    </p>
                    <p className="mt-1 text-ink">
                      {formatDate(requestedAt)} at {formatDateTime(requestedAt)}
                    </p>
                  </div>

                  {reviewedAt && (
                    <>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Reviewed On
                        </p>
                        <p className="mt-1 text-ink">
                          {formatDate(reviewedAt)} at{" "}
                          {formatDateTime(reviewedAt)}
                        </p>
                      </div>

                      {reviewedBy && (
                        <div>
                          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                            Reviewed By
                          </p>
                          <p className="mt-1 text-ink">
                            {reviewedBy.name} {reviewedBy.lastName}
                          </p>
                        </div>
                      )}
                    </>
                  )}

                  {pickupExpiresAt && (
                    <div>
                      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        Pickup Deadline
                      </p>
                      <p className="mt-1 text-ink">
                        {formatDate(pickupExpiresAt)}
                      </p>
                    </div>
                  )}

                  {cancelledAt && (
                    <div>
                      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        Cancelled On
                      </p>
                      <p className="mt-1 text-ink">
                        {formatDate(cancelledAt)} at{" "}
                        {formatDateTime(cancelledAt)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:self-start">
            <BorrowingRequestActions
              borrowingRequestId={borrowingRequestId}
              status={status}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BorrowingRequestDetail;
