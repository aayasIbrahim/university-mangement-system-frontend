export enum BatchShift {
  MORNING = "MORNING",
  DAY = "DAY",
  EVENING = "EVENING",
}

export enum BatchStatus {
  UPCOMING = "UPCOMING",
  RUNNING = "RUNNING",
  GRADUATED = "GRADUATED",
  ARCHIVED = "ARCHIVED",
}

export interface BatchProgram {
  id: string;
  name: string;
  code: string;
  degree?: string | null;
  durationYears?: number | null;
  totalCredits?: number;
  department?: {
    id: string;
    name: string;
    code: string;
  };
}

export interface BatchCounts {
  students: number;
  studentApplications: number;
}

export interface BatchStatistics {
  totalStudents: number;
  studentsByStatus: Record<string, number>;
  capacity: number;
  availableSeats: number;
  utilizationPercent: number;
  maxSemesters: number;
  isFinalSemester: boolean;
}

export interface BatchListQuery {
  page?: number;
  limit?: number;
}

export interface Batch {
  id: string;
  name: string;
  code?: string;
  programId?: string;
  admissionYear?: number;
  session?: string | null;
  shift?: BatchShift;
  startDate?: string;
  endDate?: string | null;
  expectedGraduation?: string | null;
  capacity?: number;
  currentSemester?: number;
  status?: BatchStatus;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  program?: BatchProgram;
  _count?: BatchCounts;
  statistics?: BatchStatistics;
}
