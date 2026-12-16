import apiClient from "@/lib/apiClient";
import type { ApiResponse, Course, CourseListQuery } from "@/types";
import type {
  CreateCoursePayload,
  UpdateCoursePayload,
} from "@/validations";

export function createCourse(payload: CreateCoursePayload) {
  return apiClient<ApiResponse<Course>>("/course/create-course", {
    method: "POST",
    body: payload,
  });
}

export function getAllCourses(query: CourseListQuery = {}) {
  const searchParams = new URLSearchParams();
  if (query.page !== undefined) {
    searchParams.set("page", String(query.page));
  }
  if (query.limit !== undefined) {
    searchParams.set("limit", String(query.limit));
  }
  if (query.searchTerm) {
    searchParams.set("searchTerm", query.searchTerm);
  }
  const queryString = searchParams.toString();

  return apiClient<ApiResponse<Course[]>>(
    `/course/all-course${queryString ? `?${queryString}` : ""}`,
  );
}

export function getSingleCourse(courseId: string) {
  return apiClient<ApiResponse<Course>>(`/course/${courseId}`);
}

export function updateCourse(
  courseId: string,
  payload: UpdateCoursePayload,
) {
  return apiClient<ApiResponse<Course>>(`/course/${courseId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteCourse(courseId: string) {
  return apiClient<ApiResponse<unknown>>(`/course/${courseId}`, {
    method: "DELETE",
  });
}

export function getCoursePrerequisites(courseId: string) {
  return apiClient<ApiResponse<unknown>>(
    `/course/${courseId}/prerequisites`,
  );
}
