import { useState } from "react";
import {
  Ban,
  CalendarClock,
  CheckCircle2,
  FileText,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { LoadingBanner } from "~/components/basic/loading-banner";
import { Button } from "~/components/ui/button";
import { UnbanUserDialog } from "~/components/user/unban-user-dialog";
import { useGetUserBanDetail, useGetUserDetail } from "~/hooks/use-user";
import { formatDateTime } from "~/lib/date";
import { BanUserDialog } from "~/components/user/ban-user-dialog";

type UserBanDetailCardProps = {
  userId: string;
};

export function UserBanDetailCard({ userId }: UserBanDetailCardProps) {
  const { data: ban, isLoading, isError, error } = useGetUserBanDetail(userId);

  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [unbanDialogOpen, setUnbanDialogOpen] = useState(false);

  const { data: user } = useGetUserDetail(userId);
  const isAdmin = user?.role.toLowerCase() === "admin";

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
      <>
        <section
          aria-label="Status konta i moderacja"
          className="rounded-lg border bg-card p-5 text-card-foreground shadow-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">
              Status konta
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Aktywny
            </span>
          </div>

          {!isAdmin ? (
            <div className="mt-4 border-t pt-4">
              <Button
                type="button"
                variant="destructive"
                className="w-full gap-2"
                onClick={() => setBanDialogOpen(true)}
              >
                <ShieldAlert className="h-4 w-4" />
                Zablokuj użytkownika
              </Button>
            </div>
          ) : (
            <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
              Konta administratorów nie podlegają blokadzie.
            </p>
          )}
        </section>

        <BanUserDialog
          userId={userId}
          open={banDialogOpen}
          onOpenChange={setBanDialogOpen}
        />
      </>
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
