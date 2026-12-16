import {
  generateAcademicReport,
  getAcademicReport,
  getAcademicReports,
} from "@/api";
import type { GenerateAcademicReportPayload } from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const academicReportsQueryKey = ["academic-reports"] as const;
export const academicReportQueryKey = (reportId: string) =>
  [...academicReportsQueryKey, reportId] as const;

export function useGetAcademicReports(semesterId?: string) {
  return useQuery({
    queryKey: [...academicReportsQueryKey, semesterId ?? "all"] as const,
    queryFn: () => getAcademicReports(semesterId),
  });
}

export function useGetAcademicReport(reportId: string) {
  return useQuery({
    queryKey: academicReportQueryKey(reportId),
    queryFn: () => getAcademicReport(reportId),
    enabled: Boolean(reportId),
  });
}

export function useGenerateAcademicReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GenerateAcademicReportPayload) =>
      generateAcademicReport(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: academicReportsQueryKey }),
  });
}
