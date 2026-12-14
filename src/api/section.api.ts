import apiClient from "@/lib/apiClient";
import type { ApiResponse, Section } from "@/types";
import type {
  CreateSectionPayload,
  UpdateSectionPayload,
} from "@/validations";

export function createSection(payload: CreateSectionPayload) {
  return apiClient<ApiResponse<Section>>("/section/create-section", {
    method: "POST",
    body: payload,
  });
}

export function getAllSections() {
  return apiClient<ApiResponse<Section[]>>("/section/all-sections");
}

export function getSingleSection(sectionId: string) {
  return apiClient<ApiResponse<Section>>(`/section/${sectionId}`);
}

export function updateSection(
  sectionId: string,
  payload: UpdateSectionPayload,
) {
  return apiClient<ApiResponse<Section>>(`/section/${sectionId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteSection(sectionId: string) {
  return apiClient<ApiResponse<unknown>>(`/section/${sectionId}`, {
    method: "DELETE",
  });
}
