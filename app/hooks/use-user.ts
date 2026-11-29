import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  banUser,
  getUserBanDetail,
  getUserDetail,
  getUserReportList,
  getUsers,
  unbanUser,
} from "~/api/user.api";
import type { BanUserRequest, UserListParam } from "~/types/user";
import type { SimpleListParams } from "~/types/list";

export const userKeys = {
  all: ["user"] as const,
  list: (params: UserListParam) => [...userKeys.all, "list", params] as const,
  detail: (userId: string) => [...userKeys.all, "user", userId] as const,
  banDetail: (userId: string) => [...userKeys.all, "userBan", userId] as const,
  reportList: (userId: string, params: SimpleListParams) =>
    [...userKeys.all, "userReport", userId, params] as const,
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

export function useGetUserBanDetail(userId: string | null) {
  return useQuery({
    queryKey: userKeys.banDetail(userId ?? ""),
    queryFn: () => getUserBanDetail(userId!),
    enabled: Boolean(userId),
  });
}

export function useGetUserReportList(
  userId: string | null,
  params: SimpleListParams,
) {
  return useQuery({
    queryKey: userKeys.reportList(userId ?? "", params),
    queryFn: () => getUserReportList(userId!, params),
    enabled: Boolean(userId),
    placeholderData: keepPreviousData,
  });
}

export function useUnbanUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => unbanUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}

export function useBanUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: BanUserRequest) => banUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: ["reports"] });
    },
  });
}
