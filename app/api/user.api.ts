import type { ApiResult } from "~/types/api";
import type { UserDetailResponse } from "~/types/user";
import { api } from "~/api/client";

export async function getUserDetail(
  userId: string,
): Promise<UserDetailResponse> {
  const { data } = await api.get<ApiResult<UserDetailResponse>>(
    `api/user/detail/${userId}`,
  );
  return data.data;
}