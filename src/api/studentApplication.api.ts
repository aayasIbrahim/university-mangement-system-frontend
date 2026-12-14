import apiClient from "@/lib/apiClient";
import type {
  ApplyStudentApplicationPayload,
  ApproveStudentApplicationPayload,
  RejectStudentApplicationPayload,
  VerifyStudentApplicationEmailPayload,
} from "@/validations";

export interface ApplyStudentApplicationRequest {
  payload: ApplyStudentApplicationPayload;
  resume?: File | null;
  additionalFiles?: File[];
}

export type StudentApplicationQuery = Record<
  string,
  string | number | boolean | undefined
>;

export function applyForStudentApplication({
  payload,
  resume,
  additionalFiles = [],
}: ApplyStudentApplicationRequest) {
  const formData = new FormData();
  formData.append("data", JSON.stringify(payload));

  if (resume) {
    formData.append("resume", resume);
  }

  for (const file of additionalFiles) {
    formData.append("additionalFiles", file);
  }

  return apiClient("/student-applications/apply", {
    method: "POST",
    body: formData,
  });
}

export function verifyStudentApplicationEmail(
  payload: VerifyStudentApplicationEmailPayload,
) {
  return apiClient("/student-applications/verify-email", {
    method: "POST",
    body: payload,
  });
}

export function getStudentApplications(query?: StudentApplicationQuery) {
  return apiClient("/student-applications/", { query });
}

export function approveStudentApplication(
  payload: ApproveStudentApplicationPayload,
) {
  return apiClient("/student-applications/approve", {
    method: "POST",
    body: payload,
  });
}

export function rejectStudentApplication(
  payload: RejectStudentApplicationPayload,
) {
  return apiClient("/student-applications/reject", {
    method: "POST",
    body: payload,
  });
}
