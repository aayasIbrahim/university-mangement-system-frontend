import {
  createBatch,
  deleteBatch,
  getAllBatches,
  getBatchStudents,
  getSingleBatch,
  graduateBatch,
  promoteBatch,
  updateBatch,
} from "@/api";
import type {
  CreateBatchPayload,
  UpdateBatchPayload,
} from "@/validations";
import type { BatchListQuery } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const batchesQueryKey = ["batches"] as const;
export const batchQueryKey = (batchId: string) =>
  [...batchesQueryKey, batchId] as const;
export const batchStudentsQueryKey = (batchId: string) =>
  [...batchQueryKey(batchId), "students"] as const;

export function useGetAllBatches(
  query: BatchListQuery = {},
  enabled = true,
) {
  return useQuery({
    queryKey: [...batchesQueryKey, query],
    queryFn: () => getAllBatches(query),
    enabled,
  });
}

export function useGetSingleBatch(batchId: string) {
  return useQuery({
    queryKey: batchQueryKey(batchId),
    queryFn: () => getSingleBatch(batchId),
    enabled: Boolean(batchId),
  });
}

export function useGetBatchStudents(batchId: string, enabled = true) {
  return useQuery({
    queryKey: batchStudentsQueryKey(batchId),
    queryFn: () => getBatchStudents(batchId),
    enabled: Boolean(batchId) && enabled,
  });
}

export function useCreateBatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateBatchPayload) => createBatch(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: batchesQueryKey }),
  });
}

export function useUpdateBatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      batchId,
      payload,
    }: {
      batchId: string;
      payload: UpdateBatchPayload;
    }) => updateBatch(batchId, payload),
    onSuccess: (_response, { batchId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: batchesQueryKey }),
        queryClient.invalidateQueries({ queryKey: batchQueryKey(batchId) }),
      ]),
  });
}

function useBatchAction(
  action: (batchId: string) => Promise<unknown>,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: action,
    onSuccess: (_response, batchId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: batchesQueryKey }),
        queryClient.invalidateQueries({ queryKey: batchQueryKey(batchId) }),
        queryClient.invalidateQueries({
          queryKey: batchStudentsQueryKey(batchId),
        }),
      ]),
  });
}

export function usePromoteBatch() {
  return useBatchAction(promoteBatch);
}

export function useGraduateBatch() {
  return useBatchAction(graduateBatch);
}

export function useDeleteBatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBatch,
    onSuccess: (_response, batchId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: batchesQueryKey }),
        queryClient.removeQueries({ queryKey: batchQueryKey(batchId) }),
      ]),
  });
}
