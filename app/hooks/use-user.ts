import { useQuery } from "@tanstack/react-query";
import { getUserDetail } from "~/api/user.api";

export const userKeys = {
  all: ["user"] as const,
  detail: (userId: string) => [...userKeys.all, "user", userId] as const,
};

export function useGetUserDetail(userId: string | null) {
  return useQuery({
    queryKey: userKeys.detail(userId ?? ""),
    queryFn: () => getUserDetail(userId!),
    enabled: Boolean(userId),
  });
}