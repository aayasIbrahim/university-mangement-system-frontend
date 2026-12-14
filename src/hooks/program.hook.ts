import { getAllPrograms } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const programsQueryKey = ["programs"] as const;

export function useGetAllPrograms() {
  return useQuery({
    queryKey: programsQueryKey,
    queryFn: getAllPrograms,
  });
}
