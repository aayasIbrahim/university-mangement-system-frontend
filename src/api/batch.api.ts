import apiClient from "@/lib/apiClient";
import type { ApiResponse, Batch, BatchListQuery } from "@/types";
import type {
  CreateBatchPayload,
  UpdateBatchPayload,
} from "@/validations";

export function createBatch(payload: CreateBatchPayload) {
  return apiClient<ApiResponse<Batch>>("/batch/create-batch", {
    method: "POST",
    body: payload,
  });
}

export function getAllBatches(query: BatchListQuery = {}) {
  const searchParams = new URLSearchParams();
  if (query.page !== undefined) {
    searchParams.set("page", String(query.page));
  }
  if (query.limit !== undefined) {
    searchParams.set("limit", String(query.limit));
  }
  const queryString = searchParams.toString();

  return apiClient<ApiResponse<Batch[]>>(
    `/batch/all-batches${queryString ? `?${queryString}` : ""}`,
  );
}

export function getSingleBatch(batchId: string) {
  return apiClient<ApiResponse<Batch>>(`/batch/${batchId}`);
}

export function getBatchStudents(batchId: string) {
  return apiClient<ApiResponse<unknown>>(`/batch/${batchId}/students`);
}

export function promoteBatch(batchId: string) {
  return apiClient<ApiResponse<Batch>>(`/batch/${batchId}/promote`, {
    method: "PATCH",
  });
}

export function graduateBatch(batchId: string) {
  return apiClient<ApiResponse<Batch>>(`/batch/${batchId}/graduate`, {
    method: "PATCH",
  });
}

export function updateBatch(batchId: string, payload: UpdateBatchPayload) {
  return apiClient<ApiResponse<Batch>>(`/batch/${batchId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteBatch(batchId: string) {
  return apiClient<ApiResponse<unknown>>(`/batch/${batchId}`, {
    method: "DELETE",
  });
}
