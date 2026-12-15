import apiClient from "@/lib/apiClient";
import { Department, DepartmentProgram } from "@/types";
import type { ApiResponse } from "@/types/api.types";
import type {
  AssignDepartmentAdminPayload,
  CreateDepartmentPayload,
  UpdateDepartmentPayload,
} from "@/validations";

export function createDepartment(payload: CreateDepartmentPayload) {
  return apiClient<ApiResponse<Department>>("/departments/create-department", {
    method: "POST",
    body: payload,
  });
}

export function getAllDepartments() {
  return apiClient<ApiResponse<Department[]>>("/departments/all-department");
}

export function getSingleDepartment(departmentId: string) {
  return apiClient<ApiResponse<Department>>(`/departments/${departmentId}`);
}

export function getDepartmentPrograms(departmentId: string) {
  return apiClient<ApiResponse<DepartmentProgram[]>>(
    `/departments/${departmentId}/programs`,
  );
}

export function assignDepartmentAdmin(
  departmentId: string,
  payload: AssignDepartmentAdminPayload,
) {
  return apiClient<ApiResponse<Department>>(
    `/departments/${departmentId}/admin`,
    { method: "PATCH", body: payload },
  );
}

export function updateDepartment(
  departmentId: string,
  payload: UpdateDepartmentPayload,
) {
  return apiClient<ApiResponse<Department>>(`/departments/${departmentId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteDepartment(departmentId: string) {
  return apiClient<ApiResponse<unknown>>(`/departments/${departmentId}`, {
    method: "DELETE",
  });
}
