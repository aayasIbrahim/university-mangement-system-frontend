import apiClient from "@/lib/apiClient";
import type { ApiResponse, Exam, ExamListQuery, ExamMark } from "@/types";
import type {
  CreateExamPayload,
  SubmitExamMarksPayload,
  UpdateExamPayload,
} from "@/validations";

export function createExam(payload: CreateExamPayload) {
  return apiClient<ApiResponse<Exam>>("/exam/create-exam", {
    method: "POST",
    body: payload,
  });
}

export function getAllExams(query: ExamListQuery = {}) {
  const searchParams = new URLSearchParams();
  if (query.page !== undefined) searchParams.set("page", String(query.page));
  if (query.limit !== undefined) searchParams.set("limit", String(query.limit));
  if (query.searchTerm) searchParams.set("searchTerm", query.searchTerm);
  if (query.sectionId) searchParams.set("sectionId", query.sectionId);
  if (query.type) searchParams.set("type", query.type);
  if (query.status) searchParams.set("status", query.status);
  const queryString = searchParams.toString();

  return apiClient<ApiResponse<Exam[]>>(
    `/exam/all-exam${queryString ? `?${queryString}` : ""}`,
  );
}

export function getSingleExam(examId: string) {
  return apiClient<ApiResponse<Exam>>(`/exam/${examId}`);
}

export function updateExam(examId: string, payload: UpdateExamPayload) {
  return apiClient<ApiResponse<Exam>>(`/exam/${examId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteExam(examId: string) {
  return apiClient<ApiResponse<unknown>>(`/exam/${examId}`, {
    method: "DELETE",
  });
}

export function submitExamMarks(
  examId: string,
  payload: SubmitExamMarksPayload,
) {
  return apiClient<ApiResponse<ExamMark[]>>(`/exam/${examId}/marks`, {
    method: "POST",
    body: payload,
  });
}

export function getExamMarks(examId: string) {
  return apiClient<ApiResponse<ExamMark[]>>(`/exam/${examId}/marks`);
}
