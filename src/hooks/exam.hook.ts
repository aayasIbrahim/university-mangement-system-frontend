import {
  createExam,
  deleteExam,
  getAllExams,
  getExamMarks,
  getSingleExam,
  submitExamMarks,
  updateExam,
} from "@/api";
import type {
  CreateExamPayload,
  SubmitExamMarksPayload,
  UpdateExamPayload,
} from "@/validations";
import type { ExamListQuery } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const examsQueryKey = ["exams"] as const;
export const examQueryKey = (examId: string) =>
  [...examsQueryKey, examId] as const;
export const examMarksQueryKey = (examId: string) =>
  [...examQueryKey(examId), "marks"] as const;

export function useGetAllExams(query: ExamListQuery = {}) {
  return useQuery({
    queryKey: [...examsQueryKey, query],
    queryFn: () => getAllExams(query),
  });
}

export function useGetSingleExam(examId: string) {
  return useQuery({
    queryKey: examQueryKey(examId),
    queryFn: () => getSingleExam(examId),
    enabled: Boolean(examId),
  });
}

export function useGetExamMarks(examId: string) {
  return useQuery({
    queryKey: examMarksQueryKey(examId),
    queryFn: () => getExamMarks(examId),
    enabled: Boolean(examId),
  });
}

export function useCreateExam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateExamPayload) => createExam(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: examsQueryKey }),
  });
}

export function useUpdateExam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      examId,
      payload,
    }: {
      examId: string;
      payload: UpdateExamPayload;
    }) => updateExam(examId, payload),
    onSuccess: (_response, { examId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: examsQueryKey }),
        queryClient.invalidateQueries({ queryKey: examQueryKey(examId) }),
      ]),
  });
}

export function useDeleteExam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteExam,
    onSuccess: (_response, examId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: examsQueryKey }),
        queryClient.removeQueries({ queryKey: examQueryKey(examId) }),
      ]),
  });
}

export function useSubmitExamMarks() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      examId,
      payload,
    }: {
      examId: string;
      payload: SubmitExamMarksPayload;
    }) => submitExamMarks(examId, payload),
    onSuccess: (_response, { examId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: examsQueryKey }),
        queryClient.invalidateQueries({ queryKey: examQueryKey(examId) }),
        queryClient.invalidateQueries({ queryKey: examMarksQueryKey(examId) }),
      ]),
  });
}
