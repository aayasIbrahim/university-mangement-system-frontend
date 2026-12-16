export const TranscriptStatus = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  REVOKED: "REVOKED",
} as const;

export type TranscriptStatus =
  (typeof TranscriptStatus)[keyof typeof TranscriptStatus];

export interface TranscriptEntry {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  credits: number;
  letterGrade: string | null;
  gradePoint: number | null;
  qualityPoints: number;
  isPassed: boolean;
}

export interface Transcript {
  id: string;
  studentId: string;
  semesterId: string;
  status: TranscriptStatus;
  sgpa: number;
  cgpa: number;
  attemptedCredits: number;
  earnedCredits: number;
  totalQualityPoints: number;
  issuedAt: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  student?: {
    id: string;
    studentIdNo?: string | null;
    userId?: string;
    user?: {
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
  semester?: {
    id: string;
    name: string;
    code?: string;
  };
  entries?: TranscriptEntry[];
}
