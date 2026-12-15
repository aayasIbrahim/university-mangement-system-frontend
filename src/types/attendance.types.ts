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
