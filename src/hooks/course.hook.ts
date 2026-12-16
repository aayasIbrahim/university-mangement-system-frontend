import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCoursePrerequisites,
  getSingleCourse,
  updateCourse,
} from "@/api";
import type {
  CreateCoursePayload,
  UpdateCoursePayload,
} from "@/validations";
import type { CourseListQuery } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const coursesQueryKey = ["courses"] as const;
export const courseQueryKey = (courseId: string) =>
  [...coursesQueryKey, courseId] as const;
export const coursePrerequisitesQueryKey = (courseId: string) =>
  [...courseQueryKey(courseId), "prerequisites"] as const;

export function useGetAllCourses(query: CourseListQuery = {}) {
  return useQuery({
    queryKey: [...coursesQueryKey, query],
    queryFn: () => getAllCourses(query),
  });
}

export function useGetSingleCourse(courseId: string) {
  return useQuery({
    queryKey: courseQueryKey(courseId),
    queryFn: () => getSingleCourse(courseId),
    enabled: Boolean(courseId),
  });
}

export function useGetCoursePrerequisites(
  courseId: string,
  enabled = true,
) {
  return useQuery({
    queryKey: coursePrerequisitesQueryKey(courseId),
    queryFn: () => getCoursePrerequisites(courseId),
    enabled: Boolean(courseId) && enabled,
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCoursePayload) => createCourse(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: coursesQueryKey }),
  });
}

export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      courseId,
      payload,
    }: {
      courseId: string;
      payload: UpdateCoursePayload;
    }) => updateCourse(courseId, payload),
    onSuccess: (_response, { courseId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: coursesQueryKey }),
        queryClient.invalidateQueries({ queryKey: courseQueryKey(courseId) }),
        queryClient.invalidateQueries({
          queryKey: coursePrerequisitesQueryKey(courseId),
        }),
      ]),
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourse,
    onSuccess: (_response, courseId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: coursesQueryKey }),
        queryClient.removeQueries({ queryKey: courseQueryKey(courseId) }),
      ]),
  });
}
