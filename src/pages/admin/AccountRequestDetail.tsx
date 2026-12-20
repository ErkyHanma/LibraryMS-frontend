import { useGetAccountRequestById } from "@/services/admin/queries";
import BackButton from "../../components/admin/BackButton";
import { useParams } from "react-router";
import { Spinner } from "@/components/ui/spinner";
import { User, TrendingUp, IdCard, Calendar, Shield, Mail } from "lucide-react";
import { cn, formatDate, formatDateTime } from "@/lib/utils";

const AccountRequestDetail = () => {
  const { id } = useParams();

  const { data, isFetching } = useGetAccountRequestById(parseInt(id ?? "0"));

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
            to="/admin/account-requests"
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
    user,
    status,
    createdAt,
    reviewedAt,
    reviewedBy,
    rejectionReason,
    accountRequestId,
  } = data;
  const fullName = `${user.name} ${user.lastName}`;

  return (
    <div className="min-h-screen w-full pt-20 pb-8 lg:pt-8">
      <div className="mx-auto max-w-7xl px-4">
        <BackButton
          to="/admin/account-requests"
          label="Back to list"
          variant="ghost"
        />

        {/* Header with Status Badge */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-ink">
              Request #{accountRequestId}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Submitted {formatDate(createdAt)} • Account Registration
            </p>
          </div>
          <span
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold md:px-6 md:text-lg",
              {
                "bg-destructive/10 text-destructive": status.toUpperCase() === "REJECTED",
                "bg-status-returned/10 text-status-returned":
                  status.toUpperCase() === "APPROVED",
                "bg-marigold/20 text-ink": status.toUpperCase() === "PENDING",
              },
            )}
          >
            {status}
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* User Information Card */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                <IdCard className="h-6 w-6 text-muted-foreground" />
                <h2 className="text-lg font-bold text-ink">
                  User Information
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4 border-b border-border pb-4">
                  <User className="mt-1 h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Full Name
                    </p>
                    <p className="text-base font-medium text-ink">
                      {fullName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-border pb-4">
                  <Mail className="mt-1 h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Email Address
                    </p>
                    <p className="text-base font-medium text-ink">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      University ID
                    </p>
                    <p className="mt-1 font-mono text-base font-bold text-ink">
                      {user.universityId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Registration Date
                    </p>
                    <p className="mt-1 text-base font-medium text-ink">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Account Status
                    </p>
                    <p className="mt-1 text-base font-medium text-ink">
                      {user.status}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Role
                    </p>
                    <p className="mt-1 text-base font-medium text-ink">
                      {user.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Rejection Reason Section */}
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

            {/* Request Metadata */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-lg font-bold text-ink">
                  Request Details
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Request ID
                  </p>
                  <p className="mt-2 font-mono text-base font-bold text-ink">
                    #{accountRequestId}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Submitted On
                  </p>
                  <p className="mt-2 text-base font-medium text-ink">
                    {formatDate(createdAt)} at {formatDateTime(createdAt)}
                  </p>
                </div>

                {reviewedAt && reviewedAt !== "0001-01-01T00:00:00" && (
                  <>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        Reviewed On
                      </p>
                      <p className="mt-2 text-base font-medium text-ink">
                        {formatDate(reviewedAt)} at {formatDateTime(reviewedAt)}
                      </p>
                    </div>

                    {reviewedBy && (
                      <div>
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                          Reviewed By
                        </p>
                        <p className="mt-2 text-base font-medium text-ink">
                          {reviewedBy?.name + " " + reviewedBy?.lastName}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-lg font-bold text-ink">
                  Activity Timeline
                </h2>
              </div>

              <div className="space-y-6">
                {/* Request Rejected */}
                {status.toUpperCase() === "REJECTED" &&
                  reviewedAt &&
                  reviewedAt !== "0001-01-01T00:00:00" && (
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                          <div className="h-3 w-3 rounded-full bg-destructive"></div>
                        </div>
                        <div className="h-full w-0.5 bg-muted"></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <h3 className="font-semibold text-ink">
                          Request Rejected
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDate(reviewedAt)} at{" "}
                          {formatDateTime(reviewedAt)}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Application denied. User notified via email.
                        </p>
                      </div>
                    </div>
                  )}

                {/* Under Review / Pending */}
                {status.toUpperCase() === "PENDING" && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="bg-marigold/20 flex h-14 w-8 items-center justify-center rounded-full">
                        <div className="bg-marigold h-3 w-3 rounded-full"></div>
                      </div>
                      <div className="h-full w-0.5 bg-muted"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <h3 className="font-semibold text-ink">
                        Under Review
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Processing account registration request.
                      </p>
                    </div>
                  </div>
                )}

                {/* Request Approved */}
                {status.toUpperCase() === "APPROVED" &&
                  reviewedAt &&
                  reviewedAt !== "0001-01-01T00:00:00" && (
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-status-returned/10">
                          <div className="h-3 w-3 rounded-full bg-status-returned"></div>
                        </div>
                        <div className="h-full w-0.5 bg-muted"></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <h3 className="font-semibold text-ink">
                          Request Approved
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDate(reviewedAt)} at{" "}
                          {formatDateTime(reviewedAt)}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Account approved and activated successfully.
                        </p>
                      </div>
                    </div>
                  )}

                {/* Request Submitted */}
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <div className="h-3 w-3 rounded-full bg-primary"></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-ink">
                      Request Submitted
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatDate(createdAt)} at {formatDateTime(createdAt)}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Account registration request created.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountRequestDetail;
