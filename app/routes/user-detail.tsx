import { Link, useParams } from "react-router";
import { UserDetailBanner } from "~/components/user/user-detail-banner";
import { ArrowLeft } from "lucide-react";

export default function UserDetail(){
  const {userId} = useParams<{userId:string}>();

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

    </main>
  );
}