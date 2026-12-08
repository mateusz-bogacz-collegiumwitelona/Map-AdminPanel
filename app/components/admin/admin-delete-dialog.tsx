import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { useDeleteAdminMutation } from "~/hooks/use-admin";
import type { AdminAccount } from "~/types/admin";

type AdminDeleteDialogProps = {
  admin: AdminAccount | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (message: string) => void;
};

export function AdminDeleteDialog({
  admin,
  open,
  onOpenChange,
  onSuccess,
}: AdminDeleteDialogProps) {
  const deleteAdminMutation = useDeleteAdminMutation();

  if (!admin) {
    return null;
  }

  const selectedAdmin = admin;

  function handleDelete() {
    deleteAdminMutation.mutate(selectedAdmin.id, {
      onSuccess: () => {
        onOpenChange(false);
        onSuccess("Konto administratora zostało trwale usunięte.");
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Usuń administratora</DialogTitle>
          <DialogDescription>
            Czy na pewno chcesz trwale usunąć konto{" "}
            <strong>
              {admin.firstName} {admin.lastName}
            </strong>{" "}
            ({admin.email})? Dane tego konta zostaną usunięte i nie będzie można
            ich przywrócić.
          </DialogDescription>
        </DialogHeader>

        {deleteAdminMutation.error && (
          <div role="alert" className="text-sm text-destructive">
            {deleteAdminMutation.error.message}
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
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteAdminMutation.isPending}
          >
            {deleteAdminMutation.isPending ? "Usuwanie..." : "Usuń konto"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
