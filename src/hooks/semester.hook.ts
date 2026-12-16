import {
  createSemester,
  deleteSemester,
  getAllSemesters,
  getSingleSemester,
  updateSemester,
} from "@/api";
import type {
  CreateSemesterPayload,
  UpdateSemesterPayload,
} from "@/validations";
import type { SemesterListQuery } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const semestersQueryKey = ["semesters"] as const;
export const semesterQueryKey = (semesterId: string) =>
  [...semestersQueryKey, semesterId] as const;

export function useGetAllSemesters(
  query: SemesterListQuery = {},
  enabled = true,
) {
  return useQuery({
    queryKey: [...semestersQueryKey, query],
    queryFn: () => getAllSemesters(query),
    enabled,
  });
}

export function useGetSingleSemester(semesterId: string) {
  return useQuery({
    queryKey: semesterQueryKey(semesterId),
    queryFn: () => getSingleSemester(semesterId),
    enabled: Boolean(semesterId),
  });
}

export function useCreateSemester() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSemesterPayload) => createSemester(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: semestersQueryKey }),
  });
}

export function useUpdateSemester() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      semesterId,
      payload,
    }: {
      semesterId: string;
      payload: UpdateSemesterPayload;
    }) => updateSemester(semesterId, payload),
    onSuccess: (_response, { semesterId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: semestersQueryKey }),
        queryClient.invalidateQueries({
          queryKey: semesterQueryKey(semesterId),
        }),
      ]),
  });
}

export function useDeleteSemester() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSemester,
    onSuccess: (_response, semesterId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: semestersQueryKey }),
        queryClient.removeQueries({
          queryKey: semesterQueryKey(semesterId),
        }),
      ]),
  });
}
