import apiClient from "@/lib/apiClient";
import type { ApiResponse, Exam, ExamMark } from "@/types";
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

export function getAllExams() {
  return apiClient<ApiResponse<Exam[]>>("/exam/all-exam");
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
