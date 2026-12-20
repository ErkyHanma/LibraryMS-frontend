import { useState } from "react";
import AppPagination from "@/components/books/AppPagination";
import { useGetSecurityAuditEvents } from "@/services/admin/queries";

const timestampFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatTimestamp(value: string) {
  return timestampFormatter.format(new Date(value));
}

const AuditLog = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetSecurityAuditEvents(page);

  return (
    <div className="min-h-screen w-full space-y-6 pt-20 pb-8 md:pt-4">
      <header>
        <h1 className="text-3xl font-semibold text-ink">Security audit</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Staff invitations, role changes, and account status changes.
        </p>
      </header>

      {isLoading && <p className="text-sm text-muted-foreground">Loading audit events…</p>}
      {isError && (
        <p role="alert" className="text-sm text-destructive">
          Security audit events could not be loaded.
        </p>
      )}

      {data && (
        <>
          <div
            className="max-w-full overflow-auto rounded-xl border border-border bg-card shadow-sm"
            role="region"
            aria-label="Security audit events"
            tabIndex={0}
          >
            <table className="w-full min-w-[820px] text-left text-sm">
              <caption className="sr-only">Security audit events, newest first</caption>
              <thead className="bg-muted/40 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">When</th>
                  <th scope="col" className="px-4 py-3">Actor</th>
                  <th scope="col" className="px-4 py-3">Target</th>
                  <th scope="col" className="px-4 py-3">Action</th>
                  <th scope="col" className="px-4 py-3">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((event) => (
                  <tr key={event.id}>
                    <td className="whitespace-nowrap px-4 py-3">
                      <time dateTime={event.occurredAtUtc}>
                        {formatTimestamp(event.occurredAtUtc)}
                      </time>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{event.actorName}</p>
                      <code className="text-xs text-muted-foreground">{event.actorUserId}</code>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{event.targetName}</p>
                      <code className="text-xs text-muted-foreground">{event.targetUserId}</code>
                    </td>
                    <td className="px-4 py-3">{event.action}</td>
                    <td className="px-4 py-3">{event.outcome}</td>
                  </tr>
                ))}
                {data.data.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      No security events have been recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {data.meta.totalPage > 1 && (
            <div className="flex justify-end">
              <AppPagination
                totalPage={data.meta.totalPage}
                currentPage={data.meta.page}
                setPage={setPage}
              />
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Timestamps are displayed in your device’s local timezone.
          </p>
        </>
      )}
    </div>
  );
};

export default AuditLog;
