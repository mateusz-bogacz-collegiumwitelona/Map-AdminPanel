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

type AdminDeleteModalProps = {
  admin: AdminAccount | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (message: string) => void;
};

export function AdminDeleteModal({
  admin,
  open,
  onOpenChange,
  onSuccess,
}: AdminDeleteModalProps) {
  const deleteAdminMutation = useDeleteAdminMutation();

  if (!admin) {
    return null;
  }

  const selectedAdmin = admin;

  function handleDelete() {
    deleteAdminMutation.mutate(selectedAdmin.id, {
      onSuccess: () => {
        onOpenChange(false);
        onSuccess("Konto administratora zostało dezaktywowane.");
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Usuń administratora</DialogTitle>
          <DialogDescription>
            Czy na pewno chcesz dezaktywować konto{" "}
            <strong>
              {admin.firstName} {admin.lastName}
            </strong>{" "}
            ({admin.email})? Ta operacja wyloguje administratora i ukryje konto
            na liście.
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