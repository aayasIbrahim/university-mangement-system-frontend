export const AcademicReportType = {
  SEMESTER_SUMMARY: "SEMESTER_SUMMARY",
  DEPARTMENT_PERFORMANCE: "DEPARTMENT_PERFORMANCE",
  PROGRAM_PERFORMANCE: "PROGRAM_PERFORMANCE",
  COURSE_PERFORMANCE: "COURSE_PERFORMANCE",
} as const;

export type AcademicReportType =
  (typeof AcademicReportType)[keyof typeof AcademicReportType];

export const AcademicReportStatus = {
  GENERATING: "GENERATING",
  READY: "READY",
  FAILED: "FAILED",
} as const;

export type AcademicReportStatus =
  (typeof AcademicReportStatus)[keyof typeof AcademicReportStatus];

export interface AcademicReportData {
  enrollmentCount?: number;
  gradedCount?: number;
  passedCount?: number;
  failedCount?: number;
  passRate?: number;
  averageGpa?: number;
  gradeDistribution?: Record<string, number>;
  generatedAt?: string;
}

export interface AcademicReport {
  id: string;
  semesterId: string;
  type: AcademicReportType;
  title: string;
  departmentId?: string | null;
  programId?: string | null;
  status: AcademicReportStatus;
  reportData?: AcademicReportData | null;
  errorMessage?: string | null;
  generatedAt?: string;
  completedAt?: string | null;
  createdAt?: string;
  semester?: {
    id?: string;
    name: string;
    code?: string;
  };
  department?: {
    id?: string;
    name: string;
    code?: string;
  } | null;
  program?: {
    id?: string;
    name: string;
    code?: string;
  } | null;
  generatedBy?: {
    id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}
