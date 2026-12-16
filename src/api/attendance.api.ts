import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  AttendanceRecord,
  AttendanceListQuery,
  MarkAttendancePayload,
  UpdateAttendancePayload,
} from "@/types";

function queryString(query: AttendanceListQuery = {}) {
  const searchParams = new URLSearchParams();
  if (query.page !== undefined) searchParams.set("page", String(query.page));
  if (query.limit !== undefined) searchParams.set("limit", String(query.limit));
  const value = searchParams.toString();
  return value ? `?${value}` : "";
}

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

export function getSessionAttendance(
  classSessionId: string,
  query: AttendanceListQuery = {},
) {
  return apiClient<ApiResponse<AttendanceRecord[]>>(
    `/attendance/session/${classSessionId}${queryString(query)}`,
  );
}

export function getStudentAttendance(
  studentId: string,
  query: AttendanceListQuery = {},
) {
  return apiClient<ApiResponse<AttendanceRecord[]>>(
    `/attendance/student/${studentId}${queryString(query)}`,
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
