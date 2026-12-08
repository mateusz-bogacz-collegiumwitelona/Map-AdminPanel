import { Shield, UserIcon } from "lucide-react";

const ROLE_LABELS: Record<string, string> = {
  Admin: "Administrator",
  User: "Użytkownik",
};

export function translateRole(role: string): string {
  return ROLE_LABELS[role] ?? role;
}

type UserRoleBadgeProps = {
  role: string;
  showIcon?: boolean;
};

export function UserRoleBadge({ role, showIcon = false }: UserRoleBadgeProps) {
  const isAdmin = role.toLowerCase() === "admin";
  const label = translateRole(role);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        isAdmin
          ? "border-primary/30 bg-primary/10 text-primary"
          : "bg-secondary text-secondary-foreground"
      }`}
    >
      {showIcon &&
        (isAdmin ? (
          <Shield className="h-3.5 w-3.5" />
        ) : (
          <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
        ))}
      {label}
    </span>
  );
}
