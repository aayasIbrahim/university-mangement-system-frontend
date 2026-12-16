import apiClient from "@/lib/apiClient";
import type { ApiResponse, Section, SectionListQuery } from "@/types";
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

export function getAllSections(query: SectionListQuery = {}) {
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

  return apiClient<ApiResponse<Section[]>>(
    `/section/all-sections${queryString ? `?${queryString}` : ""}`,
  );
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
