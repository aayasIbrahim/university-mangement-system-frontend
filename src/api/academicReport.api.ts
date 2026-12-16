import apiClient from "@/lib/apiClient";
import type { AcademicReport, ApiResponse } from "@/types";
import type { GenerateAcademicReportPayload } from "@/validations";

export function generateAcademicReport(
  payload: GenerateAcademicReportPayload,
) {
  return apiClient<ApiResponse<AcademicReport>>(
    "/academic-reports/generate",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function getAcademicReports(semesterId?: string) {
  return apiClient<ApiResponse<AcademicReport[]>>("/academic-reports", {
    query: semesterId ? { semesterId } : undefined,
  });
}

export function getAcademicReport(reportId: string) {
  return apiClient<ApiResponse<AcademicReport>>(
    `/academic-reports/${reportId}`,
  );
}
