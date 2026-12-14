import apiClient from "@/lib/apiClient";
import type { ApiResponse, Batch } from "@/types";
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

export function getAllBatches() {
  return apiClient<ApiResponse<Batch[]>>("/batch/all-batches");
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
