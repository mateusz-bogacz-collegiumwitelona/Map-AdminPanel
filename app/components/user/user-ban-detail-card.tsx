import { useState } from "react";
import {
  Ban,
  CalendarClock,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { LoadingBanner } from "~/components/basic/loading-banner";
import { Button } from "~/components/ui/button";
import { UnbanUserDialog } from "~/components/user/unban-user-dialog";
import { useGetUserBanDetail } from "~/hooks/use-user";
import { formatDateTime } from "~/lib/date";

type UserBanDetailCardProps = {
  userId: string;
};

export function UserBanDetailCard({ userId }: UserBanDetailCardProps) {
  const { data: ban, isLoading, isError, error } = useGetUserBanDetail(userId);

  const [unbanDialogOpen, setUnbanDialogOpen] = useState(false);

  if (isLoading) {
    return <LoadingBanner />;
  }

  if (isError || !ban) {
    return (
      <QueryErrorBanner
        error={error}
        fallbackMessage="Nie udało się pobrać informacji o blokadzie konta."
      />
    );
  }

  if (!ban.isBanned) {
    return (
      <div className="flex justify-end">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Konto aktywne (brak blokady)
        </span>
      </div>
    );
  }

  return (
    <>
      <section
        aria-label="Szczegóły blokady konta"
        className="rounded-lg border border-destructive/40 bg-destructive/5 p-5 text-card-foreground shadow-xs"
      >
        <div className="flex items-center justify-between gap-2 border-b border-destructive/20 pb-3">
          <div className="flex items-center gap-2 text-destructive">
            <Ban className="h-4 w-4 shrink-0" />
            <h2 className="text-sm font-semibold">Konto zablokowane</h2>
          </div>

          <span className="inline-flex items-center rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
            Zbanowany
          </span>
        </div>

        <dl className="mt-3.5 space-y-3 text-sm">
          <div className="space-y-1">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <CalendarClock className="h-3.5 w-3.5" />
              <span>Czas trwania blokady</span>
            </dt>
            <dd className="font-medium text-foreground">
              {ban.bannedUntil
                ? `Do ${formatDateTime(ban.bannedUntil)}`
                : "Blokada permanentna"}
            </dd>
          </div>

          <div className="space-y-1">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <FileText className="h-3.5 w-3.5" />
              <span>Powód blokady</span>
            </dt>
            <dd className="rounded-md border border-destructive/15 bg-background/80 p-2.5 text-sm whitespace-pre-wrap text-foreground">
              {ban.bannedReason?.trim() || "Nie podano powodu blokady."}
            </dd>
          </div>
        </dl>

        <div className="mt-4 border-t border-destructive/20 pt-4">
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2"
            onClick={() => setUnbanDialogOpen(true)}
          >
            <ShieldCheck className="h-4 w-4" />
            Odblokuj użytkownika
          </Button>
        </div>
      </section>

      <UnbanUserDialog
        userId={userId}
        open={unbanDialogOpen}
        onOpenChange={setUnbanDialogOpen}
      />
    </>
  );
}
