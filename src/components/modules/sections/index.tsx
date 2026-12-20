"use client";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Course, Section, Semester } from "@/types";
import {
  parsePageParam,
  useCreateSection,
  useDeleteSection,
  useGetAllCourses,
  useGetAllSections,
  useGetAllSemesters,
  useGetSingleSection,
  useUpdateSection,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import type {
  CreateSectionPayload,
  UpdateSectionPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SectionForm } from "@/components/forms/sections/section-form";
import { SectionTable } from "./section-table";

type SectionsModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "instructor"
  | "student";

interface SectionsModuleProps {
  mode: SectionsModuleMode;
}

const permissionsByMode = {
  superadmin: { canCreate: true, canEdit: true, canDelete: true },
  registrar: { canCreate: true, canEdit: true, canDelete: true },
  departmentAdmin: { canCreate: true, canEdit: true, canDelete: false },
  instructor: { canCreate: false, canEdit: false, canDelete: false },
  student: { canCreate: false, canEdit: false, canDelete: false },
} satisfies Record<
  SectionsModuleMode,
  { canCreate: boolean; canEdit: boolean; canDelete: boolean }
>;

const workspaceLabels: Record<SectionsModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  student: "Student workspace",
};

const formatDate = (date: string) => new Date(date).toLocaleDateString();

const SECTIONS_URL_DEFAULTS = { page: "1", search: "" };

export default function SectionsModule({ mode }: SectionsModuleProps) {
  const permissions = permissionsByMode[mode];
  const [urlState, setUrlState] = useUrlState(SECTIONS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const [searchInput, setSearchInput] = useState(searchTerm);

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);
  const {
    data: sectionsResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllSections({
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
  });
  const {
    data: coursesResponse,
    isError: isCoursesError,
    error: coursesError,
  } = useGetAllCourses({ page: 1, limit: 100 });
  const {
    data: semestersResponse,
    isError: isSemestersError,
    error: semestersError,
  } = useGetAllSemesters({ page: 1, limit: 100 });
  const createSection = useCreateSection();
  const updateSection = useUpdateSection();
  const deleteSection = useDeleteSection();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [viewingSectionId, setViewingSectionId] = useState<string | null>(null);
  const {
    data: sectionDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleSection(viewingSectionId ?? "");

  const sections = sectionsResponse?.data ?? [];
  const courses = coursesResponse?.data ?? [];
  const semesters = semestersResponse?.data ?? [];
  const sectionDetails = sectionDetailsResponse?.data;
  const totalPages = Math.max(sectionsResponse?.meta.totalPages ?? 1, 1);
  const courseNames = new Map(
    courses.map((course: Course) => [
      course.id,
      `${course.code} — ${course.title}`,
    ]),
  );
  const semesterNames = new Map(
    semesters.map((semester: Semester) => [semester.id, semester.name]),
  );
  const lookupsErrorMessage = [
    isCoursesError
      ? getApiErrorMessage(coursesError, "Unable to load courses.")
      : "",
    isSemestersError
      ? getApiErrorMessage(semestersError, "Unable to load semesters.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const handleCreate = async (payload: CreateSectionPayload) => {
    await createSection.mutateAsync(payload);
    toast.add({
      title: "Section created",
      description: `${payload.sectionName} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    sectionId: string,
    payload: UpdateSectionPayload,
  ) => {
    await updateSection.mutateAsync({ sectionId, payload });
    toast.add({
      title: "Section updated",
      description: `${payload.sectionName ?? editingSection?.sectionName ?? "Section"} has been updated.`,
      type: "success",
    });
    setEditingSection(null);
  };

  const handleDelete = async (section: Section) => {
    if (
      !window.confirm(
        `Delete section ${section.sectionName}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      await deleteSection.mutateAsync(section.id);
      toast.add({
        title: "Section deleted",
        description: `${section.sectionName} has been removed.`,
        type: "success",
      });
      if (viewingSectionId === section.id) setViewingSectionId(null);
    } catch (requestError) {
      toast.add({
        title: "Unable to delete section",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Sections
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            View course sections and their semester schedules.
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add section
          </Button>
        )}
      </header>

      <form
        className="flex max-w-lg gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setUrlState({ page: null, search: searchInput.trim() });
        }}
      >
        <Input
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Search sections by name"
          aria-label="Search sections"
        />
        <Button type="submit" variant="outline" aria-label="Search">
          <Search aria-hidden="true" className="size-4" />
        </Button>
      </form>

      <SectionTable
        sections={sections}
        courseNames={courseNames}
        semesterNames={semesterNames}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load sections.")
            : undefined
        }
        onRetry={() => void refetch()}
        canEdit={permissions.canEdit}
        canDelete={permissions.canDelete}
        isDeletePending={deleteSection.isPending}
        onView={setViewingSectionId}
        onEdit={setEditingSection}
        onDelete={(section) => void handleDelete(section)}
      />

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {sectionsResponse?.meta.total ?? sections.length} sections · Page{" "}
          {sectionsResponse?.meta.page ?? page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1 || isPending}
            onClick={() => setUrlState({ page: page - 1 })}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages || isPending}
            onClick={() => setUrlState({ page: page + 1 })}
          >
            Next
          </Button>
        </div>
      </div>

      {isCreateOpen && (
        <SectionForm
          courses={courses}
          semesters={semesters}
          lookupsErrorMessage={lookupsErrorMessage}
          isPending={createSection.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingSection && (
        <SectionForm
          key={editingSection.id}
          section={editingSection}
          courses={courses}
          semesters={semesters}
          lookupsErrorMessage={lookupsErrorMessage}
          isPending={updateSection.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingSection(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <Dialog
        open={Boolean(viewingSectionId)}
        onOpenChange={(open) => {
          if (!open) setViewingSectionId(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {sectionDetails?.sectionName ?? "Section details"}
            </DialogTitle>
            <DialogDescription>
              Course, semester, and section capacity.
            </DialogDescription>
          </DialogHeader>
          {isDetailsPending ? (
            <DetailsSkeleton label="Loading section details" rows={4} />
          ) : isDetailsError ? (
            <ErrorState
              compact
              title="Unable to load section details"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load section details.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : sectionDetails ? (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Course</dt>
                <dd className="font-medium text-slate-900">
                  {courseNames.get(sectionDetails.courseId) ??
                    sectionDetails.courseId}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Semester</dt>
                <dd className="font-medium text-slate-900">
                  {semesterNames.get(sectionDetails.semesterId) ??
                    sectionDetails.semesterId}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Room</dt>
                <dd className="font-medium text-slate-900">
                  {sectionDetails.roomNumber || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Capacity</dt>
                <dd className="font-medium text-slate-900">
                  {sectionDetails.capacity ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="font-medium text-slate-900">
                  {sectionDetails.isActive ? "Active" : "Inactive"}
                </dd>
              </div>
            </dl>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
