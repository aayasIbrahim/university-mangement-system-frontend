import apiClient from "@/lib/apiClient";
import type { ApiResponse, CourseEnrollment } from "@/types";
import type {
  EnrollInCoursePayload,
  UpdateEnrollmentMarksPayload,
} from "@/validations";

export function enrollInCourse(payload: EnrollInCoursePayload) {
  return apiClient<ApiResponse<CourseEnrollment>>(
    "/course-enrollments/enroll",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function updateEnrollmentMarks(
  enrollmentId: string,
  payload: UpdateEnrollmentMarksPayload,
) {
  return apiClient<ApiResponse<CourseEnrollment>>(
    `/course-enrollments/${enrollmentId}/update-marks`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}

export function dropEnrolledCourse(enrollmentId: string) {
  return apiClient<ApiResponse<unknown>>(
    `/course-enrollments/${enrollmentId}/drop`,
    { method: "PATCH" },
  );
}

export function getMyEnrollments(params?: {
  page?: number;
  limit?: number;
}) {
  return apiClient<ApiResponse<CourseEnrollment[]>>(
    "/course-enrollments/my-enrollments",
    { query: params },
  );
}

export function getMyCourses(params?: {
  page?: number;
  limit?: number;
  searchTerm?: string;
}) {
  const searchParams = new URLSearchParams();
  if (params?.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params?.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }
  if (params?.searchTerm) {
    searchParams.set("searchTerm", params.searchTerm);
  }
  const queryString = searchParams.toString();

  return apiClient<ApiResponse<CourseEnrollment[]>>(
    `/course-enrollments/my-courses${queryString ? `?${queryString}` : ""}`,
  );
}
