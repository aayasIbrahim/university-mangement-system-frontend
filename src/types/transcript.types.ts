export type TranscriptStatus = string;

export interface Transcript {
  id: string;
  studentId: string;
  semesterId: string;
  status: TranscriptStatus;
}
