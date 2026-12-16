import {
  generateTranscript,
  getAllTranscripts,
  getMyTranscripts,
  getSingleTranscript,
  publishTranscript,
} from "@/api";
import type {
  GenerateTranscriptPayload,
  TranscriptQuery,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const transcriptsQueryKey = ["transcripts"] as const;
export const transcriptListQueryKey = (query?: TranscriptQuery) =>
  [...transcriptsQueryKey, query ?? {}] as const;
export const myTranscriptsQueryKey = [...transcriptsQueryKey, "my"] as const;
export const transcriptQueryKey = (transcriptId: string) =>
  [...transcriptsQueryKey, transcriptId] as const;

export function useGetAllTranscripts(
  query?: TranscriptQuery,
  enabled = true,
) {
  return useQuery({
    queryKey: transcriptListQueryKey(query),
    queryFn: () => getAllTranscripts(query),
    enabled,
  });
}

export function useGetMyTranscripts(
  query?: TranscriptQuery,
  enabled = true,
) {
  return useQuery({
    queryKey: [...myTranscriptsQueryKey, query ?? {}] as const,
    queryFn: () => getMyTranscripts(query),
    enabled,
  });
}

export function useGetSingleTranscript(transcriptId: string) {
  return useQuery({
    queryKey: transcriptQueryKey(transcriptId),
    queryFn: () => getSingleTranscript(transcriptId),
    enabled: Boolean(transcriptId),
  });
}

export function useGenerateTranscript() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      studentId,
      payload,
    }: {
      studentId: string;
      payload: GenerateTranscriptPayload;
    }) => generateTranscript(studentId, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: transcriptsQueryKey }),
  });
}

export function usePublishTranscript() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: publishTranscript,
    onSuccess: (_response, transcriptId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: transcriptsQueryKey }),
        queryClient.invalidateQueries({
          queryKey: transcriptQueryKey(transcriptId),
        }),
      ]),
  });
}
