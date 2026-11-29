import type { BasicListParams } from "~/types/list";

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