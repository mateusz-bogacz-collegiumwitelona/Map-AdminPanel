import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getUserDetail, getUsers } from "~/api/user.api";
import type { UserListParam } from "~/types/user";

export const userKeys = {
  all: ["user"] as const,
  list: (params: UserListParam) => [...userKeys.all, "list", params] as const,
  detail: (userId: string) => [...userKeys.all, "user", userId] as const,
};

export function useUserList(params: UserListParam) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => getUsers(params),
    placeholderData: keepPreviousData,
  });
}

export function useGetUserDetail(userId: string | null) {
  return useQuery({
    queryKey: userKeys.detail(userId ?? ""),
    queryFn: () => getUserDetail(userId!),
    enabled: Boolean(userId),
  });
}