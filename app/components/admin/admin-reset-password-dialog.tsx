import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { useTriggerAdminPasswordResetMutation } from "~/hooks/use-admin";
import type { AdminAccount } from "~/types/admin";

type AdminResetPasswordDialogProps = {
  admin: AdminAccount | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (message: string) => void;
};

export function AdminResetPasswordDialog({
  admin,
  open,
  onOpenChange,
  onSuccess,
}: AdminResetPasswordDialogProps) {
  const resetPasswordMutation = useTriggerAdminPasswordResetMutation();

  if (!admin) {
    return null;
  }

  const selectedAdmin = admin;

  function handleConfirm() {
    resetPasswordMutation.mutate(selectedAdmin.id, {
      onSuccess: () => {
        onOpenChange(false);
        onSuccess(
          `Wysłano email z linkiem resetującym na ${selectedAdmin.email}.`,
        );
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Wyślij link do resetu hasła</DialogTitle>
          <DialogDescription>
            Czy na pewno wysłać email z linkiem do zmiany hasła do{" "}
            <strong>{admin.email}</strong>?
          </DialogDescription>
        </DialogHeader>

        {resetPasswordMutation.error && (
          <div role="alert" className="text-sm text-destructive">
            {resetPasswordMutation.error.message}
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
            type="button"
            onClick={handleConfirm}
            disabled={resetPasswordMutation.isPending}
          >
            {resetPasswordMutation.isPending ? "Wysyłanie..." : "Tak, wyślij"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
