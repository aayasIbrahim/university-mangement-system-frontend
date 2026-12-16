export const ExamType = {
  CLASS_TEST: "CLASS_TEST",
  QUIZ: "QUIZ",
  ASSIGNMENT: "ASSIGNMENT",
  MIDTERM: "MIDTERM",
  FINAL: "FINAL",
} as const;

export type ExamType = (typeof ExamType)[keyof typeof ExamType];

export const ExamStatus = {
  SCHEDULED: "SCHEDULED",
  ONGOING: "ONGOING",
  EVALUATED: "EVALUATED",
  PUBLISHED: "PUBLISHED",
} as const;

export type ExamStatus = (typeof ExamStatus)[keyof typeof ExamStatus];

export interface ExamListQuery {
  page?: number;
  limit?: number;
  searchTerm?: string;
  sectionId?: string;
  type?: ExamType;
  status?: ExamStatus;
}

export interface Exam {
  id: string;
  title: string;
  type: ExamType;
  status: ExamStatus;
  totalMarks: number;
  weightage: number;
  examDate: string;
  startTime: string;
  endTime: string;
  roomNumber?: string | null;
  sectionId: string;
  instructorId: string;
  createdAt?: string;
  updatedAt?: string;
  section?: {
    id?: string;
    sectionName?: string;
    course?: {
      id?: string;
      code?: string;
      title?: string;
    };
  };
  instructor?: {
    id?: string;
    userId?: string;
    user?: {
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
  marks?: ExamMark[];
}

export interface ExamMark {
  id: string;
  examId: string;
  studentId: string;
  obtainedMarks: number;
  isAbsent?: boolean;
  remarks?: string | null;
  createdAt?: string;
  updatedAt?: string;
  student?: {
    id?: string;
    user?: {
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
  submittedBy?: {
    id?: string;
    user?: {
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
}
