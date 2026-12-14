import {
  createProgram,
  deleteProgram,
  getAllPrograms,
  getSingleProgram,
  updateProgram,
} from "@/api";
import type {
  CreateProgramPayload,
  UpdateProgramPayload,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const programsQueryKey = ["programs"] as const;
export const programQueryKey = (programId: string) =>
  [...programsQueryKey, programId] as const;

export function useCreateProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProgramPayload) => createProgram(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: programsQueryKey }),
  });
}
export function useGetAllPrograms() {
  return useQuery({
    queryKey: programsQueryKey,
    queryFn: getAllPrograms,
  });
}

export function useGetSingleProgram(programId: string) {
  return useQuery({
    queryKey: programQueryKey(programId),
    queryFn: () => getSingleProgram(programId),
    enabled: Boolean(programId),
  });
}



export function useUpdateProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      programId,
      payload,
    }: {
      programId: string;
      payload: UpdateProgramPayload;
    }) => updateProgram(programId, payload),
    onSuccess: (_response, { programId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: programsQueryKey }),
        queryClient.invalidateQueries({
          queryKey: programQueryKey(programId),
        }),
      ]),
  });
}

export function useDeleteProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProgram,
    onSuccess: (_response, programId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: programsQueryKey }),
        queryClient.removeQueries({ queryKey: programQueryKey(programId) }),
      ]),
  });
}
