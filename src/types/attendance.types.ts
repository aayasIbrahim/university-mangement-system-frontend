export const AttendanceStatus = {
  PRESENT: "PRESENT",
  ABSENT: "ABSENT",
  LATE: "LATE",
  EXCUSED: "EXCUSED",
} as const;

export type AttendanceStatus =
  (typeof AttendanceStatus)[keyof typeof AttendanceStatus];

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classSessionId: string;
  status: AttendanceStatus;
  remarks?: string | null;
  createdAt?: string;
  updatedAt?: string;
  student?: {
    id?: string;
    studentIdNo?: string | null;
    user?: {
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
  classSession?: {
    id?: string;
    date?: string;
    startTime?: string;
    endTime?: string;
    topic?: string | null;
    status?: string;
  };
  submittedBy?: {
    id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

export interface AttendanceListQuery {
  page?: number;
  limit?: number;
}

export interface AttendanceRecordPayload {
  studentId: string;
  status: AttendanceStatus;
  remarks?: string;
}

export interface MarkAttendancePayload {
  attendances: AttendanceRecordPayload[];
}

export interface UpdateAttendancePayload {
  status?: AttendanceStatus;
  remarks?: string | null;
}
