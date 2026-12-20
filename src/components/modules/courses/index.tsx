"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import type { Course, Department, Program, Semester } from "@/types";
import {
  useCreateCourse,
  useDeleteCourse,
  useGetAllCourses,
  useGetAllDepartments,
  useGetAllPrograms,
  useGetAllSemesters,
  useGetCoursePrerequisites,
  useGetSingleCourse,
  useUpdateCourse,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import type {
  CreateCoursePayload,
  UpdateCoursePayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CourseForm } from "@/components/forms/courses/course-form";
import { CourseTable } from "./course-table";

type CoursesModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "student";

interface CoursesModuleProps {
  mode: CoursesModuleMode;
}

const permissionsByMode = {
  superadmin: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewPrerequisites: true,
  },
  registrar: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canViewPrerequisites: false,
  },
  departmentAdmin: {
    canCreate: false,
    canEdit: true,
    canDelete: false,
    canViewPrerequisites: true,
  },
  student: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewPrerequisites: true,
  },
} satisfies Record<
  CoursesModuleMode,
  {
    canCreate: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canViewPrerequisites: boolean;
  }
>;

const workspaceLabels: Record<CoursesModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  student: "Student workspace",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

function getPrerequisiteCourses(value: unknown) {
  let items: unknown[] = [];

  if (Array.isArray(value)) {
    items = value;
  } else if (isRecord(value)) {
    if (Array.isArray(value.data)) items = value.data;
    else if (Array.isArray(value.prerequisites)) {
      items = value.prerequisites;
    }
  }

  return items.map((item) => {
    const course = isRecord(item) && isRecord(item.course) ? item.course : item;
    if (typeof course === "string") {
      return { id: course, code: course, title: course };
    }
    if (!isRecord(course)) return null;

    const id = typeof course.id === "string" ? course.id : "";
    const code = typeof course.code === "string" ? course.code : id;
    const title = typeof course.title === "string" ? course.title : code;
    return id ? { id, code, title } : null;
  }).filter((course) => course !== null);
}

export default function CoursesModule({ mode }: CoursesModuleProps) {
  const permissions = permissionsByMode[mode];
  const {
    data: coursesResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllCourses();
  const {
    data: departmentsResponse,
    isError: isDepartmentsError,
    error: departmentsError,
  } = useGetAllDepartments();
  const {
    data: programsResponse,
    isError: isProgramsError,
    error: programsError,
  } = useGetAllPrograms();
  const {
    data: semestersResponse,
    isError: isSemestersError,
    error: semestersError,
  } = useGetAllSemesters();
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const deleteCourse = useDeleteCourse();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [viewingCourseId, setViewingCourseId] = useState<string | null>(null);

  const {
    data: courseDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleCourse(viewingCourseId ?? "");
  const {
    data: prerequisitesResponse,
    isPending: arePrerequisitesPending,
    isError: arePrerequisitesError,
    error: prerequisitesError,
    refetch: refetchPrerequisites,
  } = useGetCoursePrerequisites(
    viewingCourseId ?? "",
    permissions.canViewPrerequisites,
  );

  const courses = coursesResponse?.data ?? [];
  const departments = departmentsResponse?.data ?? [];
  const programs = programsResponse?.data ?? [];
  const semesters = semestersResponse?.data ?? [];
  const courseDetails = courseDetailsResponse?.data;
  const prerequisiteCourses = getPrerequisiteCourses(
    prerequisitesResponse?.data,
  );
  const departmentNames = new Map(
    departments.map((department: Department) => [
      department.id,
      department.name,
    ]),
  );
  const programNames = new Map(
    programs.map((program: Program) => [program.id, program.name]),
  );
  const semesterNames = new Map(
    semesters.map((semester: Semester) => [semester.id, semester.name]),
  );
  const lookupsErrorMessage = [
    isDepartmentsError
      ? getApiErrorMessage(departmentsError, "Unable to load departments.")
      : "",
    isProgramsError
      ? getApiErrorMessage(programsError, "Unable to load programs.")
      : "",
    isSemestersError
      ? getApiErrorMessage(semestersError, "Unable to load semesters.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const handleCreate = async (payload: CreateCoursePayload) => {
    await createCourse.mutateAsync(payload);
    toast.add({
      title: "Course created",
      description: `${payload.code} — ${payload.title} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    courseId: string,
    payload: UpdateCoursePayload,
  ) => {
    await updateCourse.mutateAsync({ courseId, payload });
    toast.add({
      title: "Course updated",
      description: `${payload.code ?? editingCourse?.code ?? "Course"} has been updated.`,
      type: "success",
    });
    setEditingCourse(null);
  };

  const handleDelete = async (course: Course) => {
    if (
      !window.confirm(
        `Delete ${course.code} — ${course.title}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      await deleteCourse.mutateAsync(course.id);
      toast.add({
        title: "Course deleted",
        description: `${course.code} has been removed.`,
        type: "success",
      });
      if (viewingCourseId === course.id) setViewingCourseId(null);
    } catch (requestError) {
      toast.add({
        title: "Unable to delete course",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const headingDescription =
    mode === "student"
      ? "Browse courses and review their prerequisite requirements."
      : "Browse courses and manage course details based on your role.";

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Courses
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {headingDescription}
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add course
          </Button>
        )}
      </header>

      <CourseTable
        courses={courses}
        departmentNames={departmentNames}
        programNames={programNames}
        semesterNames={semesterNames}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load courses.")
            : undefined
        }
        onRetry={() => void refetch()}
        canEdit={permissions.canEdit}
        canDelete={permissions.canDelete}
        isDeletePending={deleteCourse.isPending}
        onView={setViewingCourseId}
        onEdit={setEditingCourse}
        onDelete={(course) => void handleDelete(course)}
      />

      {isCreateOpen && (
        <CourseForm
          courses={courses}
          departments={departments}
          programs={programs}
          semesters={semesters}
          lookupsErrorMessage={lookupsErrorMessage}
          isPending={createCourse.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingCourse && (
        <CourseForm
          key={editingCourse.id}
          course={editingCourse}
          courses={courses}
          departments={departments}
          programs={programs}
          semesters={semesters}
          lookupsErrorMessage={lookupsErrorMessage}
          isPending={updateCourse.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingCourse(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <Dialog
        open={Boolean(viewingCourseId)}
        onOpenChange={(open) => {
          if (!open) setViewingCourseId(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {courseDetails?.title ?? "Course details"}
            </DialogTitle>
            <DialogDescription>
              {courseDetails?.code ?? "Course information"}
            </DialogDescription>
          </DialogHeader>
          {isDetailsPending ? (
            <DetailsSkeleton label="Loading course details" rows={4} />
          ) : isDetailsError ? (
            <ErrorState
              compact
              title="Unable to load course details"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load course details.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : courseDetails ? (
            <div className="space-y-5">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Department</dt>
                  <dd className="font-medium text-slate-900">
                    {departmentNames.get(courseDetails.departmentId) ??
                      courseDetails.departmentId}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Program</dt>
                  <dd className="font-medium text-slate-900">
                    {programNames.get(courseDetails.programId) ??
                      courseDetails.programId}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Semester</dt>
                  <dd className="font-medium text-slate-900">
                    {semesterNames.get(courseDetails.semesterId) ??
                      courseDetails.semesterId}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Credits / type</dt>
                  <dd className="font-medium text-slate-900">
                    {courseDetails.credits} / {courseDetails.type}
                  </dd>
                </div>
              </dl>
              {permissions.canViewPrerequisites && (
                <section>
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    Prerequisites
                  </h3>
                  {arePrerequisitesPending ? (
                    <DetailsSkeleton
                      label="Loading prerequisites"
                      rows={2}
                    />
                  ) : arePrerequisitesError ? (
                    <ErrorState
                      compact
                      title="Unable to load prerequisites"
                      message={getApiErrorMessage(
                        prerequisitesError,
                        "Unable to load course prerequisites.",
                      )}
                      onRetry={() => void refetchPrerequisites()}
                    />
                  ) : prerequisiteCourses.length ? (
                    <ul className="space-y-2">
                      {prerequisiteCourses.map((prerequisite) => (
                        <li
                          key={prerequisite.id}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        >
                          <span className="font-medium text-slate-900">
                            {prerequisite.code}
                          </span>{" "}
                          <span className="text-slate-600">
                            {prerequisite.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No prerequisites listed.
                    </p>
                  )}
                </section>
              )}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
