"use client";

import { Check, Download, Eye, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  parsePageParam,
  useApproveStudentApplication,
  useGetStudentApplications,
  useGetStudentApplicationResume,
  useRejectStudentApplication,
  useUrlState,
} from "@/hooks";
import type { StudentApplicationQuery } from "@/api/studentApplication.api";
import { getApiErrorMessage } from "@/lib/api-error";
import { StudentApplicationRejectZodSchema } from "@/validations";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { TableSkeleton } from "@/components/ui/table-skeleton";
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
import { toast } from "@/components/ui/toast";

type ReviewerMode = "superadmin" | "registrar" | "departmentAdmin";
type ApplicationStatusFilter = "" | "PENDING" | "APPROVED" | "REJECTED";

interface StudentApplicationModuleProps {
  mode: ReviewerMode;
}

interface ApplicationDocument {
  name: string;
  url?: string;
  previewUrl?: string;
  downloadUrl?: string;
}

interface ApplicationRecord {
  id: string;
  applicationNo?: string;
  status: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone?: string;
  programName?: string;
  batchName?: string;
  address?: string;
  emergencyPhone?: string;
  emailVerified?: boolean;
  createdAt?: string;
  resume?: ApplicationDocument;
  documents: ApplicationDocument[];
}

const workspaceLabels: Record<ReviewerMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getString = (value: unknown) =>
  typeof value === "string" ? value : undefined;

const getRecord = (value: unknown) => (isRecord(value) ? value : undefined);

function getApplicationList(response: unknown) {
  const outer = getRecord(response);
  const data = outer?.data;
  const nested = getRecord(data);
  const rows = Array.isArray(data)
    ? data
    : Array.isArray(nested?.data)
      ? nested.data
      : Array.isArray(nested?.applications)
        ? nested.applications
      : Array.isArray(outer?.applications)
        ? outer.applications
        : [];
  const meta = getRecord(outer?.meta) ?? getRecord(nested?.meta);

  return {
    rows,
    page: typeof meta?.page === "number" ? meta.page : 1,
    total: typeof meta?.total === "number" ? meta.total : rows.length,
    totalPages:
      typeof meta?.totalPages === "number" ? Math.max(meta.totalPages, 1) : 1,
  };
}

function readDocument(value: unknown, index: number): ApplicationDocument | null {
  if (typeof value === "string") {
    return { name: `Document ${index + 1}`, url: value };
  }
  const document = getRecord(value);
  if (!document) return null;

  const url =
    getString(document.url) ??
    getString(document.fileUrl) ??
    getString(document.secure_url) ??
    getString(document.secureUrl) ??
    getString(document.documentUrl);
  return {
    name:
      getString(document.originalName) ??
      getString(document.fileName) ??
      getString(document.filename) ??
      getString(document.name) ??
      `Document ${index + 1}`,
    ...(url ? { url } : {}),
  };
}

function normalizeApplication(value: unknown): ApplicationRecord | null {
  const row = getRecord(value);
  if (!row || typeof row.id !== "string") return null;

  const application = getRecord(row.studentApplication) ?? row;
  const applicant =
    getRecord(row.user) ??
    getRecord(row.applicant) ??
    getRecord(application.user) ??
    {};
  const program =
    getRecord(application.program) ?? getRecord(row.program) ?? {};
  const batch = getRecord(application.batch) ?? getRecord(row.batch) ?? {};
  const resumeValue =
    row.resume ??
    row.resumeUrl ??
    application.resume ??
    application.resumeUrl;
  const resumePreviewUrl =
    getString(row.resumePreviewUrl) ??
    getString(application.resumePreviewUrl);
  const resumeDownloadUrl =
    getString(row.resumeDownloadUrl) ??
    getString(application.resumeDownloadUrl);
  const resumeDocument =
    readDocument(resumeValue, 0) ??
    (resumePreviewUrl || resumeDownloadUrl ? { name: "Resume" } : null);
  const resume = resumeDocument
    ? {
        ...resumeDocument,
        name: "Resume",
        ...(resumePreviewUrl ? { previewUrl: resumePreviewUrl } : {}),
        ...(resumeDownloadUrl ? { downloadUrl: resumeDownloadUrl } : {}),
      }
    : null;
  const fileValues = [
    ...(Array.isArray(row.additionalFiles) ? row.additionalFiles : []),
    ...(Array.isArray(row.documents) ? row.documents : []),
    ...(Array.isArray(application.additionalFiles)
      ? application.additionalFiles
      : []),
  ];
  const documents = fileValues
    .map((file, index) => readDocument(file, index))
    .filter((file): file is ApplicationDocument => file !== null);

  const status =
    getString(row.status) ??
    getString(row.applicationStatus) ??
    getString(application.status) ??
    "UNKNOWN";

  return {
    id: row.id,
    applicationNo:
      getString(row.applicationNo) ??
      getString(application.applicationNo) ??
      undefined,
    status: status.toUpperCase(),
    firstName:
      getString(applicant.firstName) ?? getString(application.firstName) ?? "",
    middleName:
      getString(applicant.middleName) ??
      getString(application.middleName) ??
      undefined,
    lastName:
      getString(applicant.lastName) ?? getString(application.lastName) ?? "",
    email: getString(applicant.email) ?? getString(application.email) ?? "",
    phone:
      getString(applicant.phone) ?? getString(application.phone) ?? undefined,
    programName:
      getString(program.name) ?? getString(application.programName) ?? undefined,
    batchName:
      getString(batch.name) ?? getString(application.batchName) ?? undefined,
    address: getString(application.address) ?? undefined,
    emergencyPhone: getString(application.emergencyPhone) ?? undefined,
    emailVerified:
      typeof applicant.emailVerified === "boolean"
        ? applicant.emailVerified
        : undefined,
    createdAt:
      getString(row.createdAt) ?? getString(application.createdAt) ?? undefined,
    ...(resume ? { resume } : {}),
    documents,
  };
}

function applicantName(application: ApplicationRecord) {
  return (
    [
      application.firstName,
      application.middleName,
      application.lastName,
    ]
      .filter(Boolean)
      .join(" ") || application.email || application.id
  );
}

function safeDocumentUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

function downloadName(name: string) {
  return name.replace(/[\\/:*?"<>|]+/g, "_");
}

function ResumeActions({ document }: { document: ApplicationDocument }) {
  const resumeRequest = useGetStudentApplicationResume();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const showError = (error: unknown, fallback: string) => {
    toast.add({
      title: "Unable to access resume",
      description: getApiErrorMessage(error, fallback),
      type: "error",
    });
  };

  const handlePreview = async () => {
    if (!document.previewUrl) return;
    try {
      const file = await resumeRequest.mutateAsync(document.previewUrl);
      setPreviewUrl(URL.createObjectURL(file));
    } catch (error) {
      showError(error, "Please try opening the resume again.");
    }
  };

  const handleDownload = async () => {
    if (!document.downloadUrl) return;
    try {
      const file = await resumeRequest.mutateAsync(document.downloadUrl);
      const objectUrl = URL.createObjectURL(file);
      const extension =
        file.type === "application/pdf"
          ? ".pdf"
          : file.type === "application/msword"
            ? ".doc"
            : file.type ===
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              ? ".docx"
              : "";
      const link = window.document.createElement("a");
      link.href = objectUrl;
      link.download = `${downloadName(document.name)}${extension}`;
      window.document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      showError(error, "Please try downloading the resume again.");
    }
  };

  return (
    <>
      <div className="flex items-center gap-3">
        {document.previewUrl ? (
          <button
            type="button"
            onClick={() => void handlePreview()}
            disabled={resumeRequest.isPending}
            className="font-medium text-[#176b5b] underline underline-offset-2 disabled:opacity-50"
          >
            View
          </button>
        ) : (
          <span className="text-sm text-slate-500">Preview unavailable</span>
        )}
        {document.downloadUrl ? (
          <button
            type="button"
            onClick={() => void handleDownload()}
            disabled={resumeRequest.isPending}
            className="inline-flex items-center gap-1 font-medium text-slate-700 underline underline-offset-2 disabled:opacity-50"
          >
            <Download aria-hidden="true" className="size-3.5" />
            Download
          </button>
        ) : (
          <span className="text-sm text-slate-500">Download unavailable</span>
        )}
      </div>
      <Dialog
        open={Boolean(previewUrl)}
        onOpenChange={(open) => {
          if (!open) setPreviewUrl(null);
        }}
      >
        <DialogContent className="h-[85vh] max-w-4xl">
          <DialogHeader>
            <DialogTitle>Resume preview</DialogTitle>
            <DialogDescription>
              Previewing the applicant&apos;s uploaded resume.
            </DialogDescription>
          </DialogHeader>
          {previewUrl && (
            <iframe
              title="Resume preview"
              src={previewUrl}
              className="min-h-0 flex-1 rounded-md border border-slate-200"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function DocumentActions({ document }: { document: ApplicationDocument }) {
  if (document.previewUrl || document.downloadUrl) {
    return <ResumeActions document={document} />;
  }

  const url = safeDocumentUrl(document.url);
  if (!url) {
    return <span className="text-sm text-slate-500">File URL unavailable</span>;
  }

  return (
    <div className="flex items-center gap-3">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[#176b5b] underline underline-offset-2"
      >
        View
      </a>
      <a
        href={url}
        download={downloadName(document.name)}
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-medium text-slate-700 underline underline-offset-2"
      >
        <Download aria-hidden="true" className="size-3.5" />
        Download
      </a>
    </div>
  );
}

function statusClass(status: string) {
  if (status === "APPROVED") return "bg-emerald-50 text-emerald-700";
  if (status === "REJECTED") return "bg-red-50 text-red-700";
  if (status === "PENDING") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
}

const STUDENT_APPLICATIONS_URL_DEFAULTS = {
  page: "1",
  search: "",
  status: "",
};

const isApplicationStatus = (
  value: string,
): value is ApplicationStatusFilter =>
  value === "" ||
  value === "PENDING" ||
  value === "APPROVED" ||
  value === "REJECTED";

export default function StudentApplicationsModule({
  mode,
}: StudentApplicationModuleProps) {
  const [urlState, setUrlState] = useUrlState(
    STUDENT_APPLICATIONS_URL_DEFAULTS,
  );
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const statusFilter = isApplicationStatus(urlState.status)
    ? urlState.status
    : "";
  const [searchInput, setSearchInput] = useState(searchTerm);
  const [selectedApplication, setSelectedApplication] =
    useState<ApplicationRecord | null>(null);
  const [rejectingApplication, setRejectingApplication] =
    useState<ApplicationRecord | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectError, setRejectError] = useState("");

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

  const query: StudentApplicationQuery = {
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
    ...(statusFilter ? { status: statusFilter } : {}),
  };
  const {
    data: response,
    isPending,
    isError,
    error,
    refetch,
  } = useGetStudentApplications(query);
  const approveApplication = useApproveStudentApplication();
  const rejectApplication = useRejectStudentApplication();

  const result = getApplicationList(response);
  const applications = result.rows
    .map(normalizeApplication)
    .filter((application): application is ApplicationRecord => application !== null);
  const totalPages = result.totalPages;

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const handleApprove = async (application: ApplicationRecord) => {
    if (
      !window.confirm(
        `Approve ${applicantName(application)}'s student application?`,
      )
    ) {
      return;
    }

    try {
      await approveApplication.mutateAsync({
        applicationId: application.id,
      });
      toast.add({
        title: "Application approved",
        description: `${applicantName(application)}'s application was approved.`,
        type: "success",
      });
      if (selectedApplication?.id === application.id) {
        setSelectedApplication(null);
      }
    } catch (requestError) {
      toast.add({
        title: "Unable to approve application",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const handleReject = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!rejectingApplication) return;
    setRejectError("");
    const payload = {
      applicationId: rejectingApplication.id,
      reason: rejectionReason,
    };
    const parsed = StudentApplicationRejectZodSchema.safeParse(payload);
    if (!parsed.success) {
      setRejectError(
        parsed.error.issues[0]?.message ?? "Enter a valid rejection reason.",
      );
      return;
    }

    try {
      await rejectApplication.mutateAsync(parsed.data);
      toast.add({
        title: "Application rejected",
        description: `${applicantName(rejectingApplication)}'s application was rejected.`,
        type: "success",
      });
      setRejectingApplication(null);
      setRejectionReason("");
      if (selectedApplication?.id === rejectingApplication.id) {
        setSelectedApplication(null);
      }
    } catch (requestError) {
      setRejectError(
        getApiErrorMessage(requestError, "Unable to reject application."),
      );
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
          {workspaceLabels[mode]}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Student applications
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Review applicant details and supporting documents, then approve or
          reject pending applications.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setUrlState({ page: null, search: searchInput.trim() });
          }}
          className="flex max-w-lg flex-1 gap-2"
        >
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search applicants"
            aria-label="Search student applications"
          />
          <Button
            type="submit"
            variant="outline"
            aria-label="Search applications"
          >
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
        <SelectField
          value={statusFilter || "ALL"}
          options={[
            { value: "ALL", label: "All statuses" },
            { value: "PENDING", label: "Pending" },
            { value: "APPROVED", label: "Approved" },
            { value: "REJECTED", label: "Rejected" },
          ]}
          placeholder="All statuses"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              status: value === "ALL" ? "" : (value as ApplicationStatusFilter),
            });
          }}
          aria-label="Filter applications by status"
          triggerClassName="h-10 w-full sm:w-48"
        />
      </div>

      {isError ? (
        <ErrorState
          compact
          title="Unable to load student applications"
          message={getApiErrorMessage(
            error,
            "Unable to load student applications.",
          )}
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Table className="min-w-[1000px]">
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="whitespace-nowrap px-4">
                  Applicant
                </TableHead>
                <TableHead className="whitespace-nowrap">Program</TableHead>
                <TableHead className="whitespace-nowrap">Batch</TableHead>
                <TableHead className="whitespace-nowrap">Submitted</TableHead>
                <TableHead className="whitespace-nowrap">Status</TableHead>
                <TableHead className="whitespace-nowrap text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                <TableSkeleton columns={6} label="Loading applications…" />
              ) : applications.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-slate-500"
                  >
                    No student applications found.
                  </TableCell>
                </TableRow>
              ) : (
                applications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell className="px-4">
                      <span className="block font-medium text-slate-900">
                        {applicantName(application)}
                      </span>
                      <span className="text-xs text-slate-500">
                        {application.email || application.id}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-700">
                      {application.programName ?? "—"}
                    </TableCell>
                    <TableCell className="text-slate-700">
                      {application.batchName ?? "—"}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString()
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(application.status)}`}
                      >
                        {application.status.replaceAll("_", " ")}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setSelectedApplication(application)}
                          aria-label={`View ${applicantName(application)}'s application`}
                        >
                          <Eye aria-hidden="true" />
                        </Button>
                        {application.status === "PENDING" && (
                          <>
                            <Button
                              type="button"
                              variant="outline"
                              disabled={approveApplication.isPending}
                              onClick={() => void handleApprove(application)}
                              aria-label={`Approve ${applicantName(application)}`}
                            >
                              <Check
                                aria-hidden="true"
                                className="text-emerald-700"
                              />
                            </Button>
                            <Button
                              type="button"
                              variant="destructive"
                              disabled={rejectApplication.isPending}
                              onClick={() => {
                                setRejectingApplication(application);
                                setRejectionReason("");
                                setRejectError("");
                              }}
                              aria-label={`Reject ${applicantName(application)}`}
                            >
                              <X aria-hidden="true" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {result.total} applications · Page {result.page || page} of{" "}
          {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1 || isPending}
            onClick={() => setUrlState({ page: page - 1 })}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages || isPending}
            onClick={() => setUrlState({ page: page + 1 })}
          >
            Next
          </Button>
        </div>
      </div>

      <Dialog
        open={Boolean(selectedApplication)}
        onOpenChange={(open) => {
          if (!open) setSelectedApplication(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedApplication
                ? applicantName(selectedApplication)
                : "Application details"}
            </DialogTitle>
            <DialogDescription>
              Applicant details and supporting documents.
            </DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-5">
              <dl className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
                <Detail label="Email">
                  {selectedApplication.email || "—"}
                </Detail>
                <Detail label="Phone">
                  {selectedApplication.phone ?? "—"}
                </Detail>
                <Detail label="Program">
                  {selectedApplication.programName ?? "—"}
                </Detail>
                <Detail label="Batch">
                  {selectedApplication.batchName ?? "—"}
                </Detail>
                <Detail label="Emergency phone">
                  {selectedApplication.emergencyPhone ?? "—"}
                </Detail>
                <Detail label="Email verified">
                  {selectedApplication.emailVerified === undefined
                    ? "—"
                    : selectedApplication.emailVerified
                      ? "Yes"
                      : "No"}
                </Detail>
                <Detail label="Address">
                  {selectedApplication.address ?? "—"}
                </Detail>
                <Detail label="Status">
                  {selectedApplication.status.replaceAll("_", " ")}
                </Detail>
              </dl>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Resume
                </h3>
                {selectedApplication.resume ? (
                  <div className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm sm:flex-row sm:items-center">
                    <span className="font-medium text-slate-800">Resume</span>
                    <DocumentActions document={selectedApplication.resume} />
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No resume was attached.
                  </p>
                )}
              </section>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Additional documents
                </h3>
                {selectedApplication.documents.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No additional documents were attached.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {selectedApplication.documents.map((document, index) => {
                      return (
                        <li
                          key={`${document.name}-${index}`}
                          className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm sm:flex-row sm:items-center"
                        >
                          <span className="font-medium text-slate-700">
                            {document.name}
                          </span>
                          <DocumentActions document={document} />
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
              {selectedApplication.status === "PENDING" && (
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => {
                      setRejectingApplication(selectedApplication);
                      setRejectionReason("");
                      setRejectError("");
                    }}
                  >
                    Reject
                  </Button>
                  <Button
                    type="button"
                    disabled={approveApplication.isPending}
                    onClick={() => void handleApprove(selectedApplication)}
                    className="bg-[#176b5b] text-white hover:bg-[#12594c]"
                  >
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(rejectingApplication)}
        onOpenChange={(open) => {
          if (!open) {
            setRejectingApplication(null);
            setRejectError("");
          }
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Reject application</DialogTitle>
            <DialogDescription>
              Provide a reason for rejecting{" "}
              {rejectingApplication
                ? applicantName(rejectingApplication)
                : "this application"}
              .
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleReject} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Reason</span>
              <textarea
                value={rejectionReason}
                onChange={(event) => setRejectionReason(event.target.value)}
                rows={4}
                maxLength={500}
                required
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:border-[#176b5b] focus-visible:ring-2 focus-visible:ring-[#176b5b]/20"
              />
            </label>
            {rejectError && (
              <p role="alert" className="text-sm text-red-700">
                {rejectError}
              </p>
            )}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={rejectApplication.isPending}
                variant="destructive"
              >
                {rejectApplication.isPending
                  ? "Rejecting…"
                  : "Reject application"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-1 break-words font-medium text-slate-900">{children}</dd>
    </div>
  );
}
