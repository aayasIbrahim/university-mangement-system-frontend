import apiClient from "@/lib/apiClient";
import type { ApiResponse, Program } from "@/types";
import type {
  CreateProgramPayload,
  UpdateProgramPayload,
} from "@/validations";

export function createProgram(payload: CreateProgramPayload) {
  return apiClient<ApiResponse<Program>>("/program/create-program", {
    method: "POST",
    body: payload,
  });
}

export function getAllPrograms() {
  return apiClient<ApiResponse<Program[]>>("/program/all-program");
}

export function getSingleProgram(programId: string) {
  return apiClient<ApiResponse<Program>>(`/program/${programId}`);
}

export function updateProgram(
  programId: string,
  payload: UpdateProgramPayload,
) {
  return apiClient<ApiResponse<Program>>(`/program/${programId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteProgram(programId: string) {
  return apiClient<ApiResponse<unknown>>(`/program/${programId}`, {
    method: "DELETE",
  });
}
