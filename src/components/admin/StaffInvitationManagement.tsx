import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCreateStaffInvitation, useResendStaffInvitation, useRevokeStaffInvitation } from "@/services/admin/mutations";
import { useGetStaffInvitations } from "@/services/admin/queries";
import type { StaffInvitation } from "@/types";
import DialogWrapper from "./DialogWrapper";

const invitationFormSchema = z.object({
  name: z.string().trim().min(1, "Enter a first name.").max(50),
  lastName: z.string().trim().min(1, "Enter a last name.").max(50),
  email: z.email("Enter a valid email address.").max(100),
  universityId: z.string().trim().min(5, "Use at least 5 characters.").max(20),
});

type InvitationForm = z.infer<typeof invitationFormSchema>;

const timestampFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatTimestamp(value: string) {
  return timestampFormatter.format(new Date(value));
}

function getStatusStyle(status: StaffInvitation["status"]) {
  if (status === "Accepted") return "bg-status-returned/10 text-status-returned";
  if (status === "Revoked") return "bg-muted text-ink";
  if (status === "Expired") return "bg-destructive/10 text-destructive";
  return "bg-marigold/20 text-ink";
}

const StaffInvitationManagement = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data: invitations = [], isLoading, isError } = useGetStaffInvitations();
  const createInvitation = useCreateStaffInvitation();
  const resendInvitation = useResendStaffInvitation();
  const revokeInvitation = useRevokeStaffInvitation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InvitationForm>({
    resolver: zodResolver(invitationFormSchema),
    defaultValues: { name: "", lastName: "", email: "", universityId: "" },
  });

  function handleDialogChange(open: boolean) {
    setDialogOpen(open);
    if (!open) reset();
  }

  function submitInvitation(values: InvitationForm) {
    createInvitation.mutate(values, {
      onSuccess: () => {
        toast.success("Staff invitation sent.");
        handleDialogChange(false);
      },
      onError: (error) => toast.error(`Could not invite staff member: ${error.message}`),
    });
  }

  function resend(invitationId: string) {
    resendInvitation.mutate(invitationId, {
      onSuccess: () => toast.success("A new invitation link was sent."),
      onError: (error) => toast.error(`Could not resend invitation: ${error.message}`),
    });
  }

  function revoke(invitationId: string) {
    revokeInvitation.mutate(invitationId, {
      onSuccess: () => toast.success("Invitation revoked."),
      onError: (error) => toast.error(`Could not revoke invitation: ${error.message}`),
    });
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-ink">Staff invitations</h2>
          <p className="text-sm text-muted-foreground">
            Setup links expire after 72 hours. Resending replaces the previous link.
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
          <DialogTrigger asChild>
            <Button type="button">Invite Librarian</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Invite a Librarian</DialogTitle>
              <DialogDescription>
                The invitee will set their own password through a single-use link.
              </DialogDescription>
            </DialogHeader>

            <form
              method="post"
              onSubmit={handleSubmit(submitInvitation)}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="staff-first-name">First name</Label>
                  <Input
                    id="staff-first-name"
                    autoComplete="given-name"
                    maxLength={50}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "staff-name-error" : undefined}
                    {...register("name")}
                  />
                  {errors.name?.message && (
                    <p id="staff-name-error" aria-live="polite" className="text-sm text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="staff-last-name">Last name</Label>
                  <Input
                    id="staff-last-name"
                    autoComplete="family-name"
                    maxLength={50}
                    required
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? "staff-last-name-error" : undefined}
                    {...register("lastName")}
                  />
                  {errors.lastName?.message && (
                    <p id="staff-last-name-error" aria-live="polite" className="text-sm text-destructive">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="staff-email">Email</Label>
                <Input
                  id="staff-email"
                  type="email"
                  autoComplete="email"
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "staff-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email?.message && (
                  <p id="staff-email-error" aria-live="polite" className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="staff-university-id">University / staff ID</Label>
                <Input
                  id="staff-university-id"
                  autoComplete="off"
                  minLength={5}
                  maxLength={20}
                  required
                  aria-invalid={Boolean(errors.universityId)}
                  aria-describedby={errors.universityId ? "staff-id-error" : undefined}
                  {...register("universityId")}
                />
                {errors.universityId?.message && (
                  <p id="staff-id-error" aria-live="polite" className="text-sm text-destructive">
                    {errors.universityId.message}
                  </p>
                )}
              </div>

              <DialogFooter>
                <Button type="submit" disabled={createInvitation.isPending}>
                  {createInvitation.isPending ? "Sending…" : "Send invitation"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading invitations…</p>}
      {isError && (
        <p role="alert" className="text-sm text-destructive">
          Staff invitations could not be loaded.
        </p>
      )}

      {!isLoading && !isError && (
        <div
          className="max-w-full overflow-auto rounded-lg border border-border"
          role="region"
          aria-label="Staff invitations"
          tabIndex={0}
        >
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="sr-only">Staff invitations and their current status</caption>
            <thead className="bg-muted/40 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">Staff member</th>
                <th scope="col" className="px-4 py-3">University ID</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">Expires (local time)</th>
                <th scope="col" className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invitations.map((invitation) => {
                let canManage = false;
                let canRevoke = false;
                switch (invitation.status) {
                  case "Pending":
                    canManage = true;
                    canRevoke = true;
                    break;
                  case "Expired":
                    canManage = true;
                    canRevoke = true;
                    break;
                  case "Revoked":
                    canManage = true;
                    break;
                }
                const isActionPending = resendInvitation.isPending || revokeInvitation.isPending;

                return (
                  <tr key={invitation.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">
                        {invitation.name} {invitation.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{invitation.email}</p>
                    </td>
                    <td className="px-4 py-3">{invitation.universityId}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(invitation.status)}`}>
                        {invitation.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{formatTimestamp(invitation.expiresAtUtc)}</td>
                    <td className="px-4 py-3">
                      {canManage ? (
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isActionPending}
                            onClick={() => resend(invitation.id)}
                          >
                            Resend
                          </Button>
                          {canRevoke && (
                            <DialogWrapper
                              type="WARNING"
                              title="Revoke invitation"
                              description="The setup link will stop working. The pending account will remain and cannot sign in."
                              btnText="Revoke invitation"
                              onConfirm={() => revoke(invitation.id)}
                              disabled={isActionPending}
                            >
                              <Button type="button" variant="destructive" size="sm" disabled={isActionPending}>
                                Revoke
                              </Button>
                            </DialogWrapper>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {invitations.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                    No staff invitations yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-muted-foreground">Invitation and expiration times use your device’s local timezone.</p>
    </section>
  );
};

export default StaffInvitationManagement;
