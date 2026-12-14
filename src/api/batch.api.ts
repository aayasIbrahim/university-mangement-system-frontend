import apiClient from "@/lib/apiClient";
import type { ApiResponse } from "@/types/api.type";

export interface Batch {
  id: string;
  name: string;
}

export function getAllBatches() {
  return apiClient<ApiResponse<Batch[]>>("/batch/all-batches");
}
