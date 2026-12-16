import {
  createSection,
  deleteSection,
  getAllSections,
  getSingleSection,
  updateSection,
} from "@/api";
import type {
  CreateSectionPayload,
  UpdateSectionPayload,
} from "@/validations";
import type { SectionListQuery } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const sectionsQueryKey = ["sections"] as const;
export const sectionQueryKey = (sectionId: string) =>
  [...sectionsQueryKey, sectionId] as const;

export function useGetAllSections(query: SectionListQuery = {}) {
  return useQuery({
    queryKey: [...sectionsQueryKey, query],
    queryFn: () => getAllSections(query),
  });
}

export function useGetSingleSection(sectionId: string) {
  return useQuery({
    queryKey: sectionQueryKey(sectionId),
    queryFn: () => getSingleSection(sectionId),
    enabled: Boolean(sectionId),
  });
}

export function useCreateSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSectionPayload) => createSection(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sectionsQueryKey }),
  });
}

export function useUpdateSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sectionId,
      payload,
    }: {
      sectionId: string;
      payload: UpdateSectionPayload;
    }) => updateSection(sectionId, payload),
    onSuccess: (_response, { sectionId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: sectionsQueryKey }),
        queryClient.invalidateQueries({
          queryKey: sectionQueryKey(sectionId),
        }),
      ]),
  });
}

export function useDeleteSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSection,
    onSuccess: (_response, sectionId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: sectionsQueryKey }),
        queryClient.removeQueries({ queryKey: sectionQueryKey(sectionId) }),
      ]),
  });
}
