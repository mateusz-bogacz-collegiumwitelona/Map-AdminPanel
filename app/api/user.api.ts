import type { ApiResult, PagedResult } from "~/types/api";
import type {
  BanUserRequest,
  UserBanDetailResponse,
  UserDetailResponse,
  UserListItem,
  UserListParam,
  UserReportListItem,
} from "~/types/user";
import { api } from "~/api/client";
import type { SimpleListParams } from "~/types/list";

export async function getUsers(
  params: UserListParam,
): Promise<PagedResult<UserListItem>> {
  const { data } = await api.get<ApiResult<PagedResult<UserListItem>>>(
    "/api/user/list",
    {
      params: {
        pageNumber: params.pageNumber,
        pageSize: params.pageSize,
        sortBy: params.sortBy || undefined,
        sortDescending: params.sortDescending,
        searchTerm: params.searchTerm?.trim() || undefined,
        includeBanned: params.includeBanned,
        includeAdmins: params.includeAdmins,
      },
    },
  );

  return data.data;
}

export async function getUserDetail(
  userId: string,
): Promise<UserDetailResponse> {
  const { data } = await api.get<ApiResult<UserDetailResponse>>(
    `/api/user/detail/${userId}`,
  );
  return data.data;
}

export async function getUserBanDetail(
  userId: string,
): Promise<UserBanDetailResponse> {
  const { data } = await api.get<ApiResult<UserBanDetailResponse>>(
    `/api/user/detail/${userId}/ban`,
  );
  return data.data;
}

export async function getUserReportList(
  userId: string,
  params: SimpleListParams,
): Promise<PagedResult<UserReportListItem>> {
  const { data } = await api.get<ApiResult<PagedResult<UserReportListItem>>>(
    `/api/user/detail/${userId}/report`,
    {
      params: {
        pageNumber: params.pageNumber,
        pageSize: params.pageSize,
        sortBy: params.sortBy || undefined,
        sortDescending: params.sortDescending,
      },
    },
  );
  return data.data;
}

export async function unbanUser(userId: string): Promise<void> {
  await api.post<ApiResult>(`/api/ban/unban/${userId}`);
}

export async function banUser(payload: BanUserRequest): Promise<void> {
  await api.post<ApiResult>("/api/ban/ban", {
    userId: payload.userId,
    reason: payload.reason.trim(),
    duration: payload.duration,
  });
}
