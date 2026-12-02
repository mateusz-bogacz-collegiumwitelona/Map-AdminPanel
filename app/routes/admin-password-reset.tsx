import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { useSetNewAdminPasswordMutation } from "~/hooks/use-auth";
import { buttonVariants } from "~/components/ui/button";

export function meta() {
  return [{ title: "Reset password | Admin Panel" }];
}

const passwordRequirements = [
  {
    label: "At least 8 characters",
    isValid: (value: string) => value.length >= 8,
  },
  {
    label: "At least one uppercase letter",
    isValid: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "At least one number",
    isValid: (value: string) => /[0-9]/.test(value),
  },
  {
    label: "At least one special character",
    isValid: (value: string) => /[\W_]/.test(value),
  },
];

export default function AdminPasswordReset() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get("email")?.trim() ?? "";
  const token = searchParams.get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate, isPending, isSuccess, error } =
    useSetNewAdminPasswordMutation();

  const hasResetDetails = email.length > 0 && token.length > 0;
  const meetsPasswordRequirements = passwordRequirements.every((requirement) =>
    requirement.isValid(newPassword),
  );
  const passwordsMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword;

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    const redirectTimer = window.setTimeout(() => {
      navigate("/login", { replace: true });
    }, 2500);

    return () => window.clearTimeout(redirectTimer);
  }, [isSuccess, navigate]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasResetDetails || !meetsPasswordRequirements || !passwordsMatch) {
      return;
    }

    mutate({
      email,
      token,
      newPassword,
    });
  }

  if (!hasResetDetails) {
    return (
      <main className="flex min-h-svh items-center justify-center p-4">
        <section className="w-full max-w-md space-y-4 rounded-lg border bg-card p-6 text-card-foreground shadow-xs">
          <h1 className="text-2xl font-semibold">Reset password</h1>
          <div role="alert" className="text-sm text-destructive">
            This reset link is incomplete or invalid.
          </div>
          <Link to="/login" className={buttonVariants({ variant: "outline" })}>
            Back to sign in
          </Link>
        </section>
      </main>
    );
  }

  if (isSuccess) {
    return (
      <main className="flex min-h-svh items-center justify-center p-4">
        <section className="w-full max-w-md space-y-4 rounded-lg border bg-card p-6 text-card-foreground shadow-xs">
          <h1 className="text-2xl font-semibold">Password updated</h1>
          <p role="status" className="text-sm text-muted-foreground">
            Your password has been changed. Redirecting you to sign in...
          </p>
          <Link to="/login" className={buttonVariants()}>
            Go to sign in
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg border bg-card p-6 text-card-foreground shadow-xs"
      >
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Reset password</h1>
          <p className="text-sm text-muted-foreground">
            Set a new password for {email}.
          </p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="new-password">New Password</Label>
          <Input
            id="new-password"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            aria-invalid={newPassword.length > 0 && !meetsPasswordRequirements}
            required
          />
        </div>

        <ul className="space-y-1 text-xs text-muted-foreground">
          {passwordRequirements.map((requirement) => {
            const isValid = requirement.isValid(newPassword);

            return (
              <li
                key={requirement.label}
                className={isValid ? "text-green-700 dark:text-green-400" : ""}
              >
                {isValid ? "✓" : "•"} {requirement.label}
              </li>
            );
          })}
        </ul>

        <div className="grid gap-2">
          <Label htmlFor="confirm-password">Confirm New Password</Label>
          <Input
            id="confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            aria-invalid={
              confirmPassword.length > 0 && !passwordsMatch
            }
            required
          />
          {confirmPassword.length > 0 && !passwordsMatch && (
            <p role="alert" className="text-sm text-destructive">
              The passwords do not match.
            </p>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="space-y-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <p>{error.message}</p>
            {error.errors.length > 0 && (
              <ul className="list-disc space-y-1 pl-5">
                {error.errors.map((message, index) => (
                  <li key={`${message}-${index}`}>{message}</li>
                ))}
              </ul>
            )}
            <Link to="/login" className="font-medium underline">
              Back to sign in
            </Link>
          </div>
        )}

        <Button
          type="submit"
          disabled={
            isPending || !meetsPasswordRequirements || !passwordsMatch
          }
        >
          {isPending ? "Updating password..." : "Set new password"}
        </Button>

        <Link
          to="/login"
          className="text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </form>
    </main>
  );
}