import apiClient from "@/lib/apiClient";
import type { ApiResponse, Semester, SemesterListQuery } from "@/types";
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

export function getAllSemesters(query: SemesterListQuery = {}) {
  const searchParams = new URLSearchParams();
  if (query.page !== undefined) {
    searchParams.set("page", String(query.page));
  }
  if (query.limit !== undefined) {
    searchParams.set("limit", String(query.limit));
  }
  if (query.searchTerm) {
    searchParams.set("searchTerm", query.searchTerm);
  }
  const queryString = searchParams.toString();

  return apiClient<ApiResponse<Semester[]>>(
    `/semester/all-semesters${queryString ? `?${queryString}` : ""}`,
  );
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
