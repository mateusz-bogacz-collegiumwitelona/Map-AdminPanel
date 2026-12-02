import { useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { useCreateAdminMutation } from "~/hooks/use-admin";

type AdminAddModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (message: string) => void;
};

const passwordRequirements = [
  { label: "Co najmniej 8 znaków", valid: (value: string) => value.length >= 8 },
  { label: "Wielka litera", valid: (value: string) => /[A-Z]/.test(value) },
  { label: "Cyfra", valid: (value: string) => /[0-9]/.test(value) },
  {
    label: "Znak specjalny",
    valid: (value: string) => /[\W_]/.test(value),
  },
];

export function AdminAddModal({
  open,
  onOpenChange,
  onSuccess,
}: AdminAddModalProps) {
  const createAdminMutation = useCreateAdminMutation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordIsValid = passwordRequirements.every((rule) =>
    rule.valid(password),
  );
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      createAdminMutation.reset();
    }

    onOpenChange(nextOpen);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!passwordIsValid || !passwordsMatch) {
      return;
    }

    createAdminMutation.mutate(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      },
      {
        onSuccess: () => {
          setFirstName("");
          setLastName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
          onOpenChange(false);
          onSuccess("Administrator został dodany.");
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dodaj administratora</DialogTitle>
          <DialogDescription>
            Podaj dane nowego konta administratora.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="admin-add-first-name">Imię</Label>
            <Input
              id="admin-add-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              minLength={2}
              maxLength={50}
              autoComplete="given-name"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-add-last-name">Nazwisko</Label>
            <Input
              id="admin-add-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              minLength={2}
              maxLength={50}
              autoComplete="family-name"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-add-email">Email</Label>
            <Input
              id="admin-add-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              maxLength={256}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-add-password">Hasło</Label>
            <Input
              id="admin-add-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
            <ul className="space-y-1 text-xs text-muted-foreground">
              {passwordRequirements.map((rule) => {
                const valid = rule.valid(password);

                return (
                  <li
                    key={rule.label}
                    className={valid ? "text-green-700 dark:text-green-400" : ""}
                  >
                    {valid ? "✓" : "•"} {rule.label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-add-confirm-password">Powtórz hasło</Label>
            <Input
              id="admin-add-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              aria-invalid={confirmPassword.length > 0 && !passwordsMatch}
              required
            />
            {confirmPassword.length > 0 && !passwordsMatch && (
              <p className="text-sm text-destructive">
                Hasła nie są takie same.
              </p>
            )}
          </div>

          {createAdminMutation.error && (
            <div role="alert" className="text-sm text-destructive">
              {createAdminMutation.error.message}
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Anuluj
            </Button>
            <Button
              type="submit"
              disabled={
                createAdminMutation.isPending ||
                !passwordIsValid ||
                !passwordsMatch
              }
            >
              {createAdminMutation.isPending ? "Dodawanie..." : "Dodaj admina"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}