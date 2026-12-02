import { api } from "~/api/client";
import type { ApiResult, PagedResult } from "~/types/api";
import type {
  AdminAccount,
  AdminListParams,
  CreateAdminPayload,
  EditAdminPayload,
} from "~/types/admin";

export async function getAdmins(
  params: AdminListParams,
): Promise<PagedResult<AdminAccount>> {
  const { data } = await api.get<ApiResult<PagedResult<AdminAccount>>>(
    "/api/admin",
    {
      params: {
        pageNumber: params.pageNumber,
        pageSize: params.pageSize,
        searchTerm: params.searchTerm?.trim() || undefined,
        sortBy: params.sortBy || undefined,
        sortDescending: params.sortDescending,
      },
    },
  );

  return data.data;
}

export async function createAdmin(
  payload: CreateAdminPayload,
): Promise<void> {
  await api.post<ApiResult>("/api/admin", payload);
}

export async function editAdmin(
  adminId: string,
  payload: EditAdminPayload,
): Promise<void> {
  await api.patch<ApiResult>(`/api/admin/${adminId}`, payload);
}

export async function deleteAdmin(adminId: string): Promise<void> {
  await api.delete<ApiResult>(`/api/admin/${adminId}`);
}

export async function triggerAdminPasswordReset(
  adminId: string,
): Promise<void> {
  await api.post<ApiResult>(`/api/admin/${adminId}/password-reset`);
}