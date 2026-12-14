import { getAllBatches } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const batchesQueryKey = ["batches"] as const;

export function useGetAllBatches() {
  return useQuery({
    queryKey: batchesQueryKey,
    queryFn: getAllBatches,
  });
}
