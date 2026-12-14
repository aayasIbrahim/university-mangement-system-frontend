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
}
