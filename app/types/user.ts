import type { BasicListParams } from "~/types/list";
import type { ReportStatus } from "~/types/report";

export type UserSortField =
  "createdAt" | "updatedAt" | "firstName" | "lastName" | "email";

export type UserDetailResponse = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isPublic: boolean;
};

export type UserListParam = BasicListParams & {
  includeBanned?: boolean;
  includeAdmins?: boolean;
};

export type UserListItem = {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  isBanned: boolean;
  bannedUntil?: string | null;
  createdAt: string;
  updatedAt?: string | null;
};

export type UserBanDetailResponse = {
  isBanned: boolean;
  bannedUntil: string | null;
  bannedReason: string | null;
};

export type UserReportListItem = {
  id: string;
  reason: string;
  status: ReportStatus;
  createdAt: string;
  resolvedAt?: string | null;
};

export type BanUserRequest = {
  userId: string;
  reason: string;
  duration: string | null;
};
