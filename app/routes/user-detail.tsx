import { Link, useParams } from "react-router";
import { UserDetailBanner } from "~/components/user/user-detail-banner";
import { ArrowLeft } from "lucide-react";
import { UserBanDetailCard } from "~/components/user/user-ban-detail-card";
import { UserReportList } from "~/components/user/user-report-list";

export default function UserDetail() {
  const { userId } = useParams<{ userId: string }>();

  if (!userId) return null;

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div>
        <Link
          to="/users"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Powrót do listy użytkowników
        </Link>
      </div>

      <UserDetailBanner userId={userId} />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <UserReportList userId={userId} />
        </div>

        <aside className="lg:col-span-1">
          <UserBanDetailCard userId={userId} />
        </aside>
      </div>
    </main>
  );
}
