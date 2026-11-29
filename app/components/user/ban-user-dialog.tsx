import { useState } from "react";
import { ShieldAlert } from "lucide-react";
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
import { Label } from "~/components/ui/label";
import { useBanUserMutation } from "~/hooks/use-user";
import {
  isValidGuid,
  validateBanDurationDays,
  validateBanReason,
} from "~/lib/validators/ban.validator";

const BAN_DURATION_OPTIONS = [
  { value: "1", days: 1, timeSpan: "1.00:00:00", label: "24 godziny" },
  { value: "3", days: 3, timeSpan: "3.00:00:00", label: "3 dni" },
  { value: "7", days: 7, timeSpan: "7.00:00:00", label: "7 dni" },
  { value: "14", days: 14, timeSpan: "14.00:00:00", label: "14 dni" },
  { value: "30", days: 30, timeSpan: "30.00:00:00", label: "30 dni" },
  {
    value: "365",
    days: 365,
    timeSpan: "365.00:00:00",
    label: "365 dni (maks.)",
  },
  { value: "permanent", days: null, timeSpan: null, label: "Permanentnie" },
] as const;

type BanUserDialogProps = {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BanUserDialog({
  userId,
  open,
  onOpenChange,
}: BanUserDialogProps) {
  const { mutate: banUser, isPending, error, reset } = useBanUserMutation();

  const [selectedOption, setSelectedOption] = useState<string>("7");
  const [reason, setReason] = useState("");
  const [touched, setTouched] = useState(false);

  const currentOption =
    BAN_DURATION_OPTIONS.find((opt) => opt.value === selectedOption) ??
    BAN_DURATION_OPTIONS[2];

  const reasonError = validateBanReason(reason);
  const durationError = validateBanDurationDays(currentOption.days);
  const guidError = !isValidGuid(userId)
    ? "Nieprawidłowy identyfikator użytkownika."
    : null;

  const isFormValid = !reasonError && !durationError && !guidError;

  const resetForm = () => {
    setSelectedOption("7");
    setReason("");
    setTouched(false);
    reset();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isPending) {
      if (!nextOpen) resetForm();
      onOpenChange(nextOpen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);

    if (!isFormValid) return;

    banUser(
      {
        userId,
        reason: reason.trim(),
        duration: currentOption.timeSpan,
      },
      {
        onSuccess: () => {
          resetForm();
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="h-5 w-5" />
              <span>Zablokuj użytkownika</span>
            </DialogTitle>
            <DialogDescription>
              Użytkownik natychmiast straci dostęp do konta, a wszystkie
              oczekujące zgłoszenia przeciwko niemu zostaną zatwierdzone.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-1">
            <div className="space-y-1.5">
              <Label htmlFor="ban-duration">Czas trwania blokady</Label>
              <select
                id="ban-duration"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                disabled={isPending}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {BAN_DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {touched && durationError && (
                <p className="text-xs text-destructive">{durationError}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="ban-reason">Powód blokady</Label>
                <span
                  className={`text-xs ${
                    reason.trim().length > 500
                      ? "font-medium text-destructive"
                      : "text-muted-foreground"
                  }`}
                >
                  {reason.trim().length} / 500
                </span>
              </div>

              <textarea
                id="ban-reason"
                rows={4}
                maxLength={500}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                onBlur={() => setTouched(true)}
                disabled={isPending}
                placeholder="Opisz powód nałożenia blokady (5–500 znaków)..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
              {touched && reasonError && (
                <p className="text-xs text-destructive">{reasonError}</p>
              )}
            </div>

            {guidError && (
              <p className="text-xs text-destructive">{guidError}</p>
            )}

            <QueryErrorBanner
              error={error}
              fallbackMessage="Nie udało się zablokować użytkownika."
            />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => handleOpenChange(false)}
            >
              Anuluj
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={isPending || (touched && !isFormValid)}
            >
              {isPending ? "Blokowanie..." : "Zablokuj użytkownika"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
