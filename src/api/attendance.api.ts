import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  AttendanceRecord,
  MarkAttendancePayload,
  UpdateAttendancePayload,
} from "@/types";

export function markSessionAttendance(
  classSessionId: string,
  payload: MarkAttendancePayload,
) {
  return apiClient<ApiResponse<AttendanceRecord[]>>(
    `/attendance/session/${classSessionId}/mark`,
    {
      method: "POST",
      body: payload,
    },
  );
}

export function getSessionAttendance(classSessionId: string) {
  return apiClient<ApiResponse<AttendanceRecord[]>>(
    `/attendance/session/${classSessionId}`,
  );
}

export function getStudentAttendance(studentId: string) {
  return apiClient<ApiResponse<AttendanceRecord[]>>(
    `/attendance/student/${studentId}`,
  );
}

export function updateAttendance(
  attendanceId: string,
  payload: UpdateAttendancePayload,
) {
  return apiClient<ApiResponse<AttendanceRecord>>(
    `/attendance/${attendanceId}`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}
