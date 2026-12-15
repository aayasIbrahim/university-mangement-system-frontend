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

export function getMyEnrollments() {
  return apiClient<ApiResponse<CourseEnrollment[]>>(
    "/course-enrollments/my-enrollments",
  );
}

export function getMyCourses() {
  return apiClient<ApiResponse<CourseEnrollment[]>>(
    "/course-enrollments/my-courses",
  );
}
