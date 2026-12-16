import {
  approveStudentApplication,
  applyForStudentApplication,
  getStudentApplications,
  getStudentApplicationResume,
  rejectStudentApplication,
  verifyStudentApplicationEmail,
} from "@/api";
import type {
  ApplyStudentApplicationRequest,
  StudentApplicationQuery,
} from "@/api/studentApplication.api";
import type {
  ApproveStudentApplicationPayload,
  RejectStudentApplicationPayload,
  VerifyStudentApplicationEmailPayload,
} from "@/validations";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const studentApplicationsQueryKey = ["studentApplications"] as const;

export function useApplyForStudentApplication() {
  return useMutation({
    mutationFn: (request: ApplyStudentApplicationRequest) =>
      applyForStudentApplication(request),
  });
}

export function useVerifyStudentApplicationEmail() {
  return useMutation({
    mutationFn: (payload: VerifyStudentApplicationEmailPayload) =>
      verifyStudentApplicationEmail(payload),
  });
}

export function useGetStudentApplications(query?: StudentApplicationQuery) {
  return useQuery({
    queryKey: [...studentApplicationsQueryKey, query],
    queryFn: () => getStudentApplications(query),
  });
}

export function useGetStudentApplicationResume() {
  return useMutation({
    mutationFn: (url: string) => getStudentApplicationResume(url),
  });
}

export function useApproveStudentApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ApproveStudentApplicationPayload) =>
      approveStudentApplication(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: studentApplicationsQueryKey }),
  });
}

export function useRejectStudentApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RejectStudentApplicationPayload) =>
      rejectStudentApplication(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: studentApplicationsQueryKey }),
  });
}
