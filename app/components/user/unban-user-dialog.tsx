import { ShieldCheck } from "lucide-react";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { useUnbanUserMutation } from "~/hooks/use-user";

type UnbanUserDialogProps = {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UnbanUserDialog({
  userId,
  open,
  onOpenChange,
}: UnbanUserDialogProps) {
  const { mutate: unbanUser, isPending, error, reset } = useUnbanUserMutation();

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isPending) {
      if (!nextOpen) reset();
      onOpenChange(nextOpen);
    }
  };

  const handleConfirm = () => {
    unbanUser(userId, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span>Odblokuj użytkownika</span>
          </DialogTitle>
          <DialogDescription>
            Czy na pewno chcesz natychmiast zdjąć aktywną blokadę i przywrócić
            użytkownikowi pełny dostęp do konta?
          </DialogDescription>
        </DialogHeader>

        <QueryErrorBanner
          error={error}
          fallbackMessage="Nie udało się zdjąć blokady z konta."
        />

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => handleOpenChange(false)}
          >
            Anuluj
          </Button>
          <Button type="button" disabled={isPending} onClick={handleConfirm}>
            {isPending ? "Odblokowywanie..." : "Potwierdź odblokowanie"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
