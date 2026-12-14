import apiClient from "@/lib/apiClient";
import type { ApiResponse } from "@/types/api.types";

export interface Program {
  id: string;
  name: string;
}

export function getAllPrograms() {
  return apiClient<ApiResponse<Program[]>>("/program/all-program");
}
