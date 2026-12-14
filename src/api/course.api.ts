import apiClient from "@/lib/apiClient";
import type { ApiResponse, Course } from "@/types";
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

export function getAllCourses() {
  return apiClient<ApiResponse<Course[]>>("/course/all-course");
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
