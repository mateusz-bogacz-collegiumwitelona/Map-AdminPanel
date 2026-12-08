import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createAdmin,
  deleteAdmin,
  editAdmin,
  getAdmins,
  triggerAdminPasswordReset,
} from "~/api/admin.api";
import { toAuthError } from "~/lib/auth-mapper";
import type {
  AdminListParams,
  CreateAdminPayload,
  EditAdminPayload,
} from "~/types/admin";

export const adminKeys = {
  all: ["admins"] as const,
  list: (params: AdminListParams) =>
    [...adminKeys.all, "list", params] as const,
};

export function useAdminsList(params: AdminListParams) {
  return useQuery({
    queryKey: adminKeys.list(params),
    queryFn: () =>
      getAdmins(params).catch((error) => {
        throw toAuthError(error);
      }),
    placeholderData: keepPreviousData,
  });
}

export function useCreateAdminMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAdminPayload) =>
      createAdmin(payload).catch((error) => {
        throw toAuthError(error);
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useEditAdminMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      adminId,
      payload,
    }: {
      adminId: string;
      payload: EditAdminPayload;
    }) =>
      editAdmin(adminId, payload).catch((error) => {
        throw toAuthError(error);
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useDeleteAdminMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adminId: string) =>
      deleteAdmin(adminId).catch((error) => {
        throw toAuthError(error);
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useTriggerAdminPasswordResetMutation() {
  return useMutation({
    mutationFn: (adminId: string) =>
      triggerAdminPasswordReset(adminId).catch((error) => {
        throw toAuthError(error);
      }),
  });
}
