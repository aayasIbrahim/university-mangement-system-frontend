import {
  dropEnrolledCourse,
  enrollInCourse,
  getMyCourses,
  getMyEnrollments,
  updateEnrollmentMarks,
} from "@/api";
import type {
  EnrollInCoursePayload,
  UpdateEnrollmentMarksPayload,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const myEnrollmentsQueryKey = ["courseEnrollments", "mine"] as const;
export const myCoursesQueryKey = ["courseEnrollments", "myCourses"] as const;

function invalidateEnrollmentQueries(queryClient: ReturnType<typeof useQueryClient>) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: myEnrollmentsQueryKey }),
    queryClient.invalidateQueries({ queryKey: myCoursesQueryKey }),
  ]);
}

export function useGetMyEnrollments(
  enabled = true,
  params?: { page?: number; limit?: number },
) {
  return useQuery({
    queryKey: [...myEnrollmentsQueryKey, params ?? null],
    queryFn: () => getMyEnrollments(params),
    enabled,
  });
}

export function useGetMyCourses(
  enabled = true,
  params?: { page?: number; limit?: number; searchTerm?: string },
) {
  return useQuery({
    queryKey: [...myCoursesQueryKey, params ?? null],
    queryFn: () => getMyCourses(params),
    enabled,
  });
}

export function useEnrollInCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EnrollInCoursePayload) => enrollInCourse(payload),
    onSuccess: () => invalidateEnrollmentQueries(queryClient),
  });
}

export function useUpdateEnrollmentMarks() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      enrollmentId,
      payload,
    }: {
      enrollmentId: string;
      payload: UpdateEnrollmentMarksPayload;
    }) => updateEnrollmentMarks(enrollmentId, payload),
    onSuccess: () => invalidateEnrollmentQueries(queryClient),
  });
}

export function useDropEnrolledCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dropEnrolledCourse,
    onSuccess: () => invalidateEnrollmentQueries(queryClient),
  });
}
