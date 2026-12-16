import { useEffect, useState, type SubmitEvent } from "react";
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
import { useEditAdminMutation } from "~/hooks/use-admin";
import type { AdminAccount, EditAdminPayload } from "~/types/admin";

type AdminEditDialogProps = Readonly<{
  admin: AdminAccount | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (message: string) => void;
}>;

export function AdminEditDialog({
  admin,
  open,
  onOpenChange,
  onSuccess,
}: Readonly<AdminEditDialogProps>) {
  const editAdminMutation = useEditAdminMutation();
  const { reset: resetEditMutation } = editAdminMutation;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (admin && open) {
      setFirstName(admin.firstName);
      setLastName(admin.lastName);
      setEmail(admin.email);
      resetEditMutation();
    }
  }, [admin, open, resetEditMutation]);

  if (!admin) {
    return null;
  }

  const selectedAdmin = admin;

  const payload: EditAdminPayload = {};

  if (firstName.trim() !== admin.firstName) {
    payload.firstName = firstName.trim();
  }
  if (lastName.trim() !== admin.lastName) {
    payload.lastName = lastName.trim();
  }
  if (email.trim() !== admin.email) {
    payload.email = email.trim();
  }

  const hasChanges = Object.keys(payload).length > 0;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasChanges) {
      return;
    }

    editAdminMutation.mutate(
      { adminId: selectedAdmin.id, payload },
      {
        onSuccess: () => {
          onOpenChange(false);
          onSuccess(
            "Dane administratora zostały zmienione. Wysłano powiadomienie email.",
          );
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edytuj administratora</DialogTitle>
          <DialogDescription>
            Zmiana danych wyśle powiadomienie na adres administratora.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="admin-edit-first-name">Imię</Label>
            <Input
              id="admin-edit-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              minLength={2}
              maxLength={50}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-edit-last-name">Nazwisko</Label>
            <Input
              id="admin-edit-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              minLength={2}
              maxLength={50}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="admin-edit-email">Email</Label>
            <Input
              id="admin-edit-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              maxLength={256}
              required
            />
          </div>

          {editAdminMutation.error && (
            <div role="alert" className="text-sm text-destructive">
              {editAdminMutation.error.message}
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
              disabled={!hasChanges || editAdminMutation.isPending}
            >
              {editAdminMutation.isPending ? "Zapisywanie..." : "Zapisz zmiany"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
