import { useState } from "react";
import {
  Check,
  Copy,
  Globe,
  Lock,
  Mail,
  Shield,
  User as UserIcon,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { useGetUserDetail } from "~/hooks/use-user";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { LoadingBanner } from "~/components/basic/loading-banner";

type UserDetailBannerProps = {
  userId: string;
};

export function UserDetailBanner({ userId }: UserDetailBannerProps) {
  const { data: user, isLoading, isError, error } = useGetUserDetail(userId);
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    if (!user?.id) return;
    await navigator.clipboard.writeText(user.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      LoadingBanner()
    );
  }

  if (isError || !user) {
    return (
      <QueryErrorBanner
        error={error}
        fallbackMessage="Nie udało się pobrać szczegółów użytkownika."
      />
    );
  }

  const initials =
    `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase();

  return (
    <section
      aria-label="Informacje o użytkowniku"
      className="rounded-lg border bg-card p-5 text-card-foreground shadow-xs sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Lewa strona: Awatar, Imię i Nazwisko, Email, ID */}
        <div className="flex items-start gap-4 sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border bg-primary/10 text-lg font-semibold text-primary">
            {initials || <UserIcon className="h-6 w-6" />}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {user.firstName} {user.lastName}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <a
                href={`mailto:${user.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{user.email}</span>
              </a>

              <div className="inline-flex items-center gap-1.5">
                <span className="font-mono text-xs text-muted-foreground/80">
                  ID: {user.id}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleCopyId}
                  className="h-6 w-6 text-muted-foreground hover:text-foreground"
                  title="Kopiuj ID użytkownika"
                  aria-label="Kopiuj ID użytkownika"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Prawa strona: Odznaki (Rola + Widoczność profilu) */}
        <div className="flex flex-wrap items-center gap-2 border-t pt-3 lg:border-t-0 lg:pt-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            <Shield className="h-3.5 w-3.5 text-primary" />
            {user.role}
          </span>

          {user.isPublic ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700">
              <Globe className="h-3.5 w-3.5" />
              Profil publiczny
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              Profil prywatny
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
