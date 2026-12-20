import { formatDate } from "@/lib/utils";
import type { UserProfileDto, UserStatus } from "@/types";
import { Calendar, Edit3Icon, IdCard, Mail } from "lucide-react";
import UserAvatar from "../shared/UserAvatar";
import { Button } from "../ui/button";

import EditProfileDialog from "./EditProfileDialog";
import { useAuth } from "@/contexts/AuthContext";

const statusStyles: Record<
  UserStatus,
  { bg: string; text: string; label: string }
> = {
  APPROVED: {
    bg: "bg-status-returned/10",
    text: "text-status-returned",
    label: "Approved",
  },
  BLOCKED: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    label: "Blocked",
  },
  PENDING: {
    bg: "bg-marigold/20",
    text: "text-ink",
    label: "Pending",
  },
};

const ProfileSidebar = ({ user }: { user: UserProfileDto }) => {
  const { user: authenticatedUser, isDemo } = useAuth();

  const canEdit =
    !!authenticatedUser &&
    (authenticatedUser.id === user.id ||
      authenticatedUser.role.toUpperCase() === "ADMIN");

  const status = statusStyles[user.status.toUpperCase() as UserStatus] ?? {
    bg: "bg-muted",
    text: "text-ink",
    label: user.status,
  };

  return (
    <div className="w-full md:max-w-75 lg:max-w-87.5">
      <div className="sticky top-22 rounded-lg bg-card p-6 shadow-sm">
        <div className="flex flex-col items-center">
          <div className="group relative mb-2">
            <UserAvatar
              width={84}
              height={84}
              textSize={34}
              profileImageUrl={user.profileImageUrl}
              fullname={`${user.name} ${user.lastName}`}
            />
            {canEdit && (
              <EditProfileDialog user={user}>
                <button
                  type="button"
                  disabled={isDemo}
                  className="bg-primary absolute -right-1 -bottom-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg active:scale-95"
                  aria-label="Edit profile picture"
                >
                  <Edit3Icon className="h-3.5 w-3.5" />
                </button>
              </EditProfileDialog>
            )}
          </div>

          <h2 className="text-xl font-bold text-ink">
            {user.name + " " + user.lastName}
          </h2>
          <span
            className={`mt-3 rounded-full px-3 py-1 text-xs font-medium ${status.bg} ${status.text}`}
          >
            {status.label}
          </span>
        </div>

        <div className="mt-6 space-y-4 border-t pt-6">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm break-all text-ink">{user.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <IdCard className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">University ID</p>
              <p className="text-sm text-wrap text-ink">
                {user.universityId}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Member Since</p>
              <p className="text-sm text-ink">
                {formatDate(user.joinedAt)}
              </p>
            </div>
          </div>

          {canEdit && (
            <div className="border- mt-6 flex w-full space-y-4 border-t pt-6">
              <div className="flex w-full items-center justify-center">
                <EditProfileDialog user={user}>
                  <Button disabled={isDemo} className="w-full">
                    Edit Profile
                  </Button>
                </EditProfileDialog>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
