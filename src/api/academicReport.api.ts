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

export function getAcademicReports() {
  return apiClient<ApiResponse<AcademicReport[]>>("/academic-reports");
}

export function getAcademicReport(reportId: string) {
  return apiClient<ApiResponse<AcademicReport>>(
    `/academic-reports/${reportId}`,
  );
}
