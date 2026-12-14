import {
  assignDepartmentAdmin,
  createDepartment,
  deleteDepartment,
  getAllDepartments,
  getDepartmentPrograms,
  getSingleDepartment,
  updateDepartment,
} from "@/api";
import type {
  AssignDepartmentAdminPayload,
  CreateDepartmentPayload,
  UpdateDepartmentPayload,
} from "@/validations";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const departmentsQueryKey = ["departments"] as const;
export const departmentQueryKey = (departmentId: string) =>
  [...departmentsQueryKey, departmentId] as const;
export const departmentProgramsQueryKey = (departmentId: string) =>
  [...departmentQueryKey(departmentId), "programs"] as const;

export function useGetAllDepartments() {
  return useQuery({
    queryKey: departmentsQueryKey,
    queryFn: getAllDepartments,
  });
}

export function useGetSingleDepartment(departmentId: string) {
  return useQuery({
    queryKey: departmentQueryKey(departmentId),
    queryFn: () => getSingleDepartment(departmentId),
    enabled: Boolean(departmentId),
  });
}

export function useGetDepartmentPrograms(departmentId: string) {
  return useQuery({
    queryKey: departmentProgramsQueryKey(departmentId),
    queryFn: () => getDepartmentPrograms(departmentId),
    enabled: Boolean(departmentId),
  });
}

export function useCreateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateDepartmentPayload) =>
      createDepartment(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: departmentsQueryKey }),
  });
}

export function useUpdateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      departmentId,
      payload,
    }: {
      departmentId: string;
      payload: UpdateDepartmentPayload;
    }) => updateDepartment(departmentId, payload),
    onSuccess: (_response, { departmentId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: departmentsQueryKey }),
        queryClient.invalidateQueries({
          queryKey: departmentQueryKey(departmentId),
        }),
      ]),
  });
}

export function useAssignDepartmentAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      departmentId,
      payload,
    }: {
      departmentId: string;
      payload: AssignDepartmentAdminPayload;
    }) => assignDepartmentAdmin(departmentId, payload),
    onSuccess: (_response, { departmentId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: departmentsQueryKey }),
        queryClient.invalidateQueries({
          queryKey: departmentQueryKey(departmentId),
        }),
      ]),
  });
}

export function useDeleteDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDepartment,
    onSuccess: (_response, departmentId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: departmentsQueryKey }),
        queryClient.removeQueries({
          queryKey: departmentQueryKey(departmentId),
        }),
      ]),
  });
}
