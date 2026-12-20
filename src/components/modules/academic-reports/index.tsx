"use client";

import { BarChart3, Eye, Plus } from "lucide-react";
import { useState } from "react";
import type {
  AcademicReport,
  AcademicReportType,
  Department,
  Program,
  Semester,
} from "@/types";
import {
  AcademicReportStatus,
  AcademicReportType as AcademicReportTypes,
} from "@/types";
import {
  useGenerateAcademicReport,
  useGetAcademicReport,
  useGetAcademicReports,
  useGetAllDepartments,
  useGetAllPrograms,
  useGetAllSemesters,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import {
  GenerateAcademicReportZodSchema,
  type GenerateAcademicReportPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { SelectField } from "@/components/ui/select-field";

type AcademicReportsMode = "superadmin" | "registrar" | "departmentAdmin";

interface AcademicReportsModuleProps {
  mode: AcademicReportsMode;
}

const workspaceLabels: Record<AcademicReportsMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
};

const descriptions: Record<AcademicReportsMode, string> = {
  superadmin: "Generate and review academic performance reports.",
  registrar: "Generate and review semester academic reports.",
  departmentAdmin: "Review academic performance across your department.",
};

const reportTypeLabels: Record<AcademicReportType, string> = {
  SEMESTER_SUMMARY: "Semester summary",
  DEPARTMENT_PERFORMANCE: "Department performance",
  PROGRAM_PERFORMANCE: "Program performance",
  COURSE_PERFORMANCE: "Course performance",
};

const statusClassNames = {
  [AcademicReportStatus.GENERATING]: "bg-blue-50 text-blue-700",
  [AcademicReportStatus.READY]: "bg-emerald-50 text-emerald-700",
  [AcademicReportStatus.FAILED]: "bg-red-50 text-red-700",
} as const;

const ACADEMIC_REPORTS_URL_DEFAULTS = { semester: "" };

export default function AcademicReportsModule({
  mode,
}: AcademicReportsModuleProps) {
  const [urlState, setUrlState] = useUrlState(ACADEMIC_REPORTS_URL_DEFAULTS);
  const semesterFilter = urlState.semester;
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [viewingReportId, setViewingReportId] = useState("");
  const [semesterId, setSemesterId] = useState("");
  const [reportType, setReportType] = useState<AcademicReportType>(
    AcademicReportTypes.SEMESTER_SUMMARY,
  );
  const [title, setTitle] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [programId, setProgramId] = useState("");
  const [formError, setFormError] = useState("");

  const {
    data: reportsResponse,
    isPending: areReportsPending,
    isError: areReportsError,
    error: reportsError,
    refetch: refetchReports,
  } = useGetAcademicReports(semesterFilter || undefined);
  const {
    data: semestersResponse,
    isPending: areSemestersPending,
    isError: areSemestersError,
    error: semestersError,
  } = useGetAllSemesters({ page: 1, limit: 100 });
  const {
    data: departmentsResponse,
    isPending: areDepartmentsPending,
    isError: areDepartmentsError,
    error: departmentsError,
  } = useGetAllDepartments();
  const {
    data: programsResponse,
    isPending: areProgramsPending,
    isError: areProgramsError,
    error: programsError,
  } = useGetAllPrograms();
  const {
    data: reportDetailsResponse,
    isPending: areDetailsPending,
    isError: areDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetAcademicReport(viewingReportId);
  const generateReport = useGenerateAcademicReport();

  const reports = reportsResponse?.data ?? [];
  const semesters = semestersResponse?.data ?? [];
  const departments = departmentsResponse?.data ?? [];
  const programs = programsResponse?.data ?? [];
  const reportDetails = reportDetailsResponse?.data;
  const reportSemesterNames = new Map(
    semesters.map((semester: Semester) => [semester.id, semester.name]),
  );
  const lookupError = [
    areSemestersError
      ? getApiErrorMessage(semestersError, "Unable to load semesters.")
      : "",
    areDepartmentsError
      ? getApiErrorMessage(departmentsError, "Unable to load departments.")
      : "",
    areProgramsError
      ? getApiErrorMessage(programsError, "Unable to load programs.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const resetForm = () => {
    setSemesterId("");
    setReportType(AcademicReportTypes.SEMESTER_SUMMARY);
    setTitle("");
    setDepartmentId("");
    setProgramId("");
    setFormError("");
  };

  const submitReport = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const payload: GenerateAcademicReportPayload = {
      semesterId,
      type: reportType,
      title,
      ...(reportType === AcademicReportTypes.DEPARTMENT_PERFORMANCE &&
      departmentId
        ? { departmentId }
        : {}),
      ...(reportType === AcademicReportTypes.PROGRAM_PERFORMANCE && programId
        ? { programId }
        : {}),
    };
    const parsed = GenerateAcademicReportZodSchema.safeParse(payload);

    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message ?? "Enter valid report details.",
      );
      return;
    }

    try {
      await generateReport.mutateAsync(parsed.data);
      toast.add({
        title: "Academic report generated",
        description: "The report has been added to the report history.",
        type: "success",
      });
      setIsGenerateOpen(false);
      resetForm();
    } catch (requestError) {
      setFormError(
        getApiErrorMessage(requestError, "Unable to generate this report."),
      );
    }
  };

  const openGenerateDialog = () => {
    resetForm();
    setIsGenerateOpen(true);
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            <BarChart3 aria-hidden="true" className="size-7 text-[#176b5b]" />
            Academic reports
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {descriptions[mode]}
          </p>
        </div>
        <Button
          type="button"
          onClick={openGenerateDialog}
          className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
        >
          <Plus aria-hidden="true" className="size-4" />
          Generate report
        </Button>
      </header>

      <label
        htmlFor="report-semester-filter"
        className="block max-w-sm space-y-1.5 text-sm font-medium text-slate-700"
      >
        <span>Filter by semester</span>
        <SelectField
          id="report-semester-filter"
          value={semesterFilter || "ALL"}
          options={[
            { value: "ALL", label: "All semesters" },
            ...semesters.map((semester: Semester) => ({
              value: semester.id,
              label: `${semester.name}${
                semester.code ? ` (${semester.code})` : ""
              }`,
            })),
          ]}
          placeholder="All semesters"
          onValueChange={(value) =>
            setUrlState({ semester: value === "ALL" ? "" : value })
          }
          disabled={areSemestersPending || areSemestersError}
        />
      </label>

      {areReportsError ? (
        <ErrorState
          compact
          title="Unable to load academic reports"
          message={getApiErrorMessage(
            reportsError,
            "Unable to load academic reports.",
          )}
          onRetry={() => void refetchReports()}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Table className="min-w-[900px]">
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="px-4">Report</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Semester</TableHead>
                <TableHead>Generated</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {areReportsPending ? (
                <TableSkeleton
                  columns={6}
                  label="Loading academic reports…"
                />
              ) : reports.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-slate-500"
                  >
                    No academic reports found.
                  </TableCell>
                </TableRow>
              ) : (
                reports.map((report: AcademicReport) => (
                  <TableRow key={report.id}>
                    <TableCell className="px-4">
                      <span className="font-semibold text-slate-900">
                        {report.title}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {reportTypeLabels[report.type]}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {report.semester?.name ??
                        reportSemesterNames.get(report.semesterId) ??
                        report.semesterId}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {report.generatedAt
                        ? new Date(report.generatedAt).toLocaleString()
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClassNames[report.status]}`}
                      >
                        {report.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setViewingReportId(report.id)}
                          aria-label={`View ${report.title}`}
                        >
                          <Eye aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <p className="text-sm text-slate-500">
        {reports.length} report{reports.length === 1 ? "" : "s"}
        {semesterFilter ? " in the selected semester" : ""}
      </p>

      <Dialog
        open={isGenerateOpen}
        onOpenChange={(open) => {
          setIsGenerateOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Generate an academic report</DialogTitle>
            <DialogDescription>
              Select a semester and report scope. The report is computed from
              completed course enrollments.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitReport} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Report title</span>
              <Input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Fall 2026 semester summary"
                required
                maxLength={120}
              />
            </label>
            <label
              htmlFor="report-semester"
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>Semester</span>
              <SelectField
                id="report-semester"
                value={semesterId}
                options={semesters.map((semester: Semester) => ({
                  value: semester.id,
                  label: `${semester.name}${
                    semester.code ? ` (${semester.code})` : ""
                  }`,
                }))}
                placeholder={
                  areSemestersPending
                    ? "Loading semesters…"
                    : "Select a semester"
                }
                onValueChange={setSemesterId}
                disabled={areSemestersPending || areSemestersError}
              />
            </label>
            <label
              htmlFor="report-type"
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>Report type</span>
              <SelectField
                id="report-type"
                value={reportType}
                options={Object.values(AcademicReportTypes).map((type) => ({
                  value: type,
                  label: reportTypeLabels[type],
                }))}
                placeholder="Select a report type"
                onValueChange={(value) => {
                  setReportType(value as AcademicReportType);
                  setDepartmentId("");
                  setProgramId("");
                }}
              />
            </label>
            {reportType === AcademicReportTypes.DEPARTMENT_PERFORMANCE && (
              <label
                htmlFor="report-department"
                className="block space-y-1.5 text-sm font-medium text-slate-700"
              >
                <span>Department</span>
                <SelectField
                  id="report-department"
                  value={departmentId}
                  options={departments.map((department: Department) => ({
                    value: department.id,
                    label: `${department.name} (${department.code})`,
                  }))}
                  placeholder={
                    areDepartmentsPending
                      ? "Loading departments…"
                      : "Select a department"
                  }
                  onValueChange={setDepartmentId}
                  disabled={areDepartmentsPending || areDepartmentsError}
                />
              </label>
            )}
            {reportType === AcademicReportTypes.PROGRAM_PERFORMANCE && (
              <label
                htmlFor="report-program"
                className="block space-y-1.5 text-sm font-medium text-slate-700"
              >
                <span>Program</span>
                <SelectField
                  id="report-program"
                  value={programId}
                  options={programs.map((program: Program) => ({
                    value: program.id,
                    label: `${program.name} (${program.code})`,
                  }))}
                  placeholder={
                    areProgramsPending
                      ? "Loading programs…"
                      : "Select a program"
                  }
                  onValueChange={setProgramId}
                  disabled={areProgramsPending || areProgramsError}
                />
              </label>
            )}
            {lookupError && (
              <p role="alert" className="text-sm text-red-700">
                {lookupError}
              </p>
            )}
            {formError && (
              <p role="alert" className="text-sm text-red-700">
                {formError}
              </p>
            )}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={
                  generateReport.isPending ||
                  areSemestersPending ||
                  (reportType === AcademicReportTypes.DEPARTMENT_PERFORMANCE &&
                    (areDepartmentsPending || !departmentId)) ||
                  (reportType === AcademicReportTypes.PROGRAM_PERFORMANCE &&
                    (areProgramsPending || !programId))
                }
                className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
              >
                {generateReport.isPending ? "Generating…" : "Generate report"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(viewingReportId)}
        onOpenChange={(open) => {
          if (!open) setViewingReportId("");
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {reportDetails?.title ?? "Academic report details"}
            </DialogTitle>
            <DialogDescription>
              Aggregated results for completed course enrollments.
            </DialogDescription>
          </DialogHeader>
          {areDetailsPending ? (
            <div
              aria-label="Loading report details"
              className="space-y-4"
            >
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-5 w-40" />
              <div className="space-y-3">
                {Array.from({ length: 4 }, (_, index) => (
                  <Skeleton key={index} className="h-4 w-full" />
                ))}
              </div>
            </div>
          ) : areDetailsError ? (
            <ErrorState
              compact
              title="Unable to load report"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load report.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : reportDetails ? (
            <ReportDetails report={reportDetails} />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ReportDetails({ report }: { report: AcademicReport }) {
  const data = report.reportData;
  const gradeDistribution = Object.entries(data?.gradeDistribution ?? {}).sort(
    ([gradeA], [gradeB]) => gradeA.localeCompare(gradeB),
  );
  const generatorName = [
    report.generatedBy?.firstName,
    report.generatedBy?.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-5">
      <dl className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
        <ReportDetail label="Type">{reportTypeLabels[report.type]}</ReportDetail>
        <ReportDetail label="Status">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClassNames[report.status]}`}
          >
            {report.status}
          </span>
        </ReportDetail>
        <ReportDetail label="Semester">
          {report.semester?.name ?? report.semesterId}
        </ReportDetail>
        {report.department && (
          <ReportDetail label="Department">
            {report.department.name}
            {report.department.code ? ` (${report.department.code})` : ""}
          </ReportDetail>
        )}
        {report.program && (
          <ReportDetail label="Program">
            {report.program.name}
            {report.program.code ? ` (${report.program.code})` : ""}
          </ReportDetail>
        )}
        <ReportDetail label="Generated">
          {report.generatedAt
            ? new Date(report.generatedAt).toLocaleString()
            : "—"}
        </ReportDetail>
        <ReportDetail label="Generated by">
          {generatorName || report.generatedBy?.email || "—"}
        </ReportDetail>
      </dl>

      {report.status === AcademicReportStatus.FAILED && report.errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {report.errorMessage}
        </p>
      )}

      {report.status === AcademicReportStatus.READY && data && (
        <>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Metric label="Enrollments" value={data.enrollmentCount} />
            <Metric label="Graded" value={data.gradedCount} />
            <Metric label="Passed" value={data.passedCount} />
            <Metric label="Failed" value={data.failedCount} />
            <Metric
              label="Pass rate"
              value={
                data.passRate === undefined ? "—" : `${data.passRate.toFixed(2)}%`
              }
            />
            <Metric
              label="Average GPA"
              value={
                data.averageGpa === undefined
                  ? "—"
                  : data.averageGpa.toFixed(2)
              }
            />
          </dl>
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Grade distribution
            </h3>
            {gradeDistribution.length === 0 ? (
              <p className="text-sm text-slate-500">
                No graded enrollments were included in this report.
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {gradeDistribution.map(([grade, count]) => (
                  <div
                    key={grade}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <span className="font-medium text-slate-700">{grade}</span>
                    <span className="text-slate-600">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function ReportDetail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium text-slate-900">{children}</dd>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: number | string | undefined;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-slate-900">
        {value ?? "—"}
      </dd>
    </div>
  );
}
