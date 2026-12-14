import apiClient from "@/lib/apiClient";
import type { ApiResponse, Semester } from "@/types";
import type {
  CreateSemesterPayload,
  UpdateSemesterPayload,
} from "@/validations";

export function createSemester(payload: CreateSemesterPayload) {
  return apiClient<ApiResponse<Semester>>("/semester/create-semester", {
    method: "POST",
    body: payload,
  });
}

export function getAllSemesters() {
  return apiClient<ApiResponse<Semester[]>>("/semester/all-semesters");
}

export function getSingleSemester(semesterId: string) {
  return apiClient<ApiResponse<Semester>>(`/semester/${semesterId}`);
}

export function updateSemester(
  semesterId: string,
  payload: UpdateSemesterPayload,
) {
  return apiClient<ApiResponse<Semester>>(`/semester/${semesterId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteSemester(semesterId: string) {
  return apiClient<ApiResponse<unknown>>(`/semester/${semesterId}`, {
    method: "DELETE",
  });
}
