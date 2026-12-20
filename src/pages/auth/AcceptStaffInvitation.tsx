import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiError } from "@/services/apiError";
import { acceptStaffInvitation } from "@/services/auth/api";
import { useAuth } from "@/contexts/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const acceptanceSchema = z
  .object({
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .max(100, "Use no more than 100 characters.")
      .regex(/[a-z]/, "Include a lowercase letter.")
      .regex(/[A-Z]/, "Include an uppercase letter.")
      .regex(/\d/, "Include a number.")
      .regex(/[^a-zA-Z0-9]/, "Include a symbol."),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords must match.",
    path: ["confirmPassword"],
  });

type AcceptanceForm = z.infer<typeof acceptanceSchema>;

const AcceptStaffInvitation = () => {
  const [token] = useState(
    () => new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "",
  );
  const [serverError, setServerError] = useState("");
  const [isAccepted, setIsAccepted] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AcceptanceForm>({
    resolver: zodResolver(acceptanceSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  useEffect(() => {
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname,
    );
  }, []);

  async function handleAcceptance(values: AcceptanceForm) {
    setServerError("");

    try {
      await acceptStaffInvitation({ ...values, token });
      toast.success("Staff account activated. You can now sign in.");
      setIsAccepted(true);
    } catch (error) {
      if (error instanceof ApiError) {
        setServerError(error.getUserMessage());
        return;
      }

      setServerError("We could not activate the invitation. Please try again.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <section className="w-full max-w-lg rounded-xl bg-card p-6 shadow-sm sm:p-8">
        <img className="mb-4 h-auto w-14" src="/images/Logo.png" alt="LibraryMS" />
        <h1 className="text-2xl font-semibold text-ink">Set up your staff account</h1>

        {!token ? (
          <div className="mt-4 space-y-4">
            <p role="alert" className="text-sm text-destructive">
              This invitation link is missing or has already been removed from the address bar.
            </p>
            <p className="text-sm text-muted-foreground">
              Ask an administrator to send you a new invitation.
            </p>
            <Link className="text-primary font-medium underline" to="/auth/login">
              Go to sign in
            </Link>
          </div>
        ) : isAccepted ? (
          <div className="mt-4 space-y-4">
            <p role="status" className="text-sm text-status-returned">
              Your Librarian account is active. Sign in with the invited email address.
            </p>
            {user ? (
              <Button
                type="button"
                onClick={async () => {
                  await logout();
                  navigate("/auth/login", { replace: true });
                }}
              >
                Sign out and continue
              </Button>
            ) : (
              <Link className="text-primary font-medium underline" to="/auth/login">
                Go to sign in
              </Link>
            )}
          </div>
        ) : (
          <>
            <p className="mb-5 mt-2 text-sm text-muted-foreground">
              Choose a password to activate your Librarian account.
            </p>
            <form
              aria-labelledby="staff-invitation-heading"
              method="post"
              onSubmit={handleSubmit(handleAcceptance)}
              className="flex flex-col gap-5"
            >
              <h2 id="staff-invitation-heading" className="sr-only">
                Choose an account password
              </h2>

              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password
                      ? "password-help password-error"
                      : "password-help"
                  }
                  {...register("password")}
                />
                <p id="password-help" className="text-xs text-muted-foreground">
                  Use 8 or more characters with uppercase, lowercase, a number, and a symbol.
                </p>
                {errors.password?.message && (
                  <p id="password-error" aria-live="polite" className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword?.message && (
                  <p id="confirm-password-error" aria-live="polite" className="text-sm text-destructive">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {serverError && (
                <p role="alert" className="text-sm text-destructive">
                  {serverError}
                </p>
              )}

              <Button type="submit" disabled={isSubmitting} className="form-btn">
                {isSubmitting ? "Activating account…" : "Set password and activate"}
              </Button>
            </form>
          </>
        )}
      </section>
    </main>
  );
};

export default AcceptStaffInvitation;
