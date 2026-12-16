import apiClient from "@/lib/apiClient";
import type { ApiResponse, Transcript } from "@/types";
import type {
  GenerateTranscriptPayload,
  TranscriptQuery,
} from "@/validations";

export function generateTranscript(
  studentId: string,
  payload: GenerateTranscriptPayload,
) {
  return apiClient<ApiResponse<Transcript>>(
    `/transcripts/${studentId}/generate`,
    {
      method: "POST",
      body: payload,
    },
  );
}

export function getAllTranscripts(query?: TranscriptQuery) {
  return apiClient<ApiResponse<Transcript[]>>("/transcripts", { query });
}

export function getMyTranscripts(query?: TranscriptQuery) {
  return apiClient<ApiResponse<Transcript[]>>("/transcripts/my", { query });
}

export function publishTranscript(transcriptId: string) {
  return apiClient<ApiResponse<Transcript>>(
    `/transcripts/${transcriptId}/publish`,
    {
      method: "PATCH",
    },
  );
}

export function getSingleTranscript(transcriptId: string) {
  return apiClient<ApiResponse<Transcript>>(`/transcripts/${transcriptId}`);
}
