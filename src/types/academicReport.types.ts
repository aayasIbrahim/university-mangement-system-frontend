export const AcademicReportType = {
  SEMESTER_SUMMARY: "SEMESTER_SUMMARY",
  DEPARTMENT_PERFORMANCE: "DEPARTMENT_PERFORMANCE",
  PROGRAM_PERFORMANCE: "PROGRAM_PERFORMANCE",
  COURSE_PERFORMANCE: "COURSE_PERFORMANCE",
} as const;

export type AcademicReportType =
  (typeof AcademicReportType)[keyof typeof AcademicReportType];

export interface AcademicReport {
  id: string;
  semesterId: string;
  type: AcademicReportType;
  title: string;
  departmentId?: string | null;
  programId?: string | null;
}
