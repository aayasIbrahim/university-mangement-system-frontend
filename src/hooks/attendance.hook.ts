import {
  getSessionAttendance,
  getStudentAttendance,
  markSessionAttendance,
  updateAttendance,
} from "@/api";
import type {
  MarkAttendancePayload,
  UpdateAttendancePayload,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const attendanceQueryKey = ["attendance"] as const;
export const sessionAttendanceQueryKey = (classSessionId: string) =>
  [...attendanceQueryKey, "session", classSessionId] as const;
export const studentAttendanceQueryKey = (studentId: string) =>
  [...attendanceQueryKey, "student", studentId] as const;

export function useGetSessionAttendance(classSessionId: string) {
  return useQuery({
    queryKey: sessionAttendanceQueryKey(classSessionId),
    queryFn: () => getSessionAttendance(classSessionId),
    enabled: Boolean(classSessionId),
  });
}

export function useGetStudentAttendance(studentId: string) {
  return useQuery({
    queryKey: studentAttendanceQueryKey(studentId),
    queryFn: () => getStudentAttendance(studentId),
    enabled: Boolean(studentId),
  });
}

export function useMarkSessionAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      classSessionId,
      payload,
    }: {
      classSessionId: string;
      payload: MarkAttendancePayload;
    }) => markSessionAttendance(classSessionId, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: attendanceQueryKey }),
  });
}

export function useUpdateAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      attendanceId,
      payload,
    }: {
      attendanceId: string;
      payload: UpdateAttendancePayload;
    }) => updateAttendance(attendanceId, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: attendanceQueryKey }),
  });
}
