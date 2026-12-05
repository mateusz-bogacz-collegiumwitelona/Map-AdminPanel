import { formatDateTime } from "~/lib/date";

type UserStatusBadgeProps = {
  isBanned: boolean;
  bannedUntil?: string | null;
};

export function UserStatusBadge({
  isBanned,
  bannedUntil,
}: UserStatusBadgeProps) {
  if (!isBanned) {
    return (
      <span className="inline-flex w-fit items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        Aktywny
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-0.5">
      <span className="inline-flex w-fit items-center rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
        Zbanowany
      </span>
      {bannedUntil && (
        <span className="text-xs whitespace-nowrap text-muted-foreground">
          do {formatDateTime(bannedUntil)}
        </span>
      )}
    </div>
  );
}
