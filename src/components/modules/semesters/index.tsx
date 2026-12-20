"use client";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Semester } from "@/types";
import {
  parsePageParam,
  useCreateSemester,
  useDeleteSemester,
  useGetAllSemesters,
  useGetSingleSemester,
  useUpdateSemester,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import type {
  CreateSemesterPayload,
  UpdateSemesterPayload,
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
import { SemesterForm } from "@/components/forms/semesters/semester-form";
import { SemesterTable } from "./semester-table";

type SemestersModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "instructor"
  | "financeAdmin"
  | "student";

interface SemestersModuleProps {
  mode: SemestersModuleMode;
}

const permissionsByMode = {
  superadmin: { canCreate: true, canEdit: true, canDelete: true },
  registrar: { canCreate: true, canEdit: true, canDelete: false },
  departmentAdmin: { canCreate: false, canEdit: false, canDelete: false },
  instructor: { canCreate: false, canEdit: false, canDelete: false },
  financeAdmin: { canCreate: false, canEdit: false, canDelete: false },
  student: { canCreate: false, canEdit: false, canDelete: false },
} satisfies Record<
  SemestersModuleMode,
  { canCreate: boolean; canEdit: boolean; canDelete: boolean }
>;

const workspaceLabels: Record<SemestersModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  financeAdmin: "Finance workspace",
  student: "Student workspace",
};

const formatDate = (date: string) => new Date(date).toLocaleDateString();

const SEMESTERS_URL_DEFAULTS = { page: "1", search: "" };

export default function SemestersModule({ mode }: SemestersModuleProps) {
  const permissions = permissionsByMode[mode];
  const [urlState, setUrlState] = useUrlState(SEMESTERS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const [searchInput, setSearchInput] = useState(searchTerm);

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);
  const {
    data: semestersResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllSemesters({
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
  });
  const createSemester = useCreateSemester();
  const updateSemester = useUpdateSemester();
  const deleteSemester = useDeleteSemester();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingSemester, setEditingSemester] = useState<Semester | null>(null);
  const [viewingSemesterId, setViewingSemesterId] = useState<string | null>(
    null,
  );
  const {
    data: semesterDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleSemester(viewingSemesterId ?? "");

  const semesters = semestersResponse?.data ?? [];
  const semesterDetails = semesterDetailsResponse?.data;
  const totalPages = Math.max(semestersResponse?.meta.totalPages ?? 1, 1);

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const handleCreate = async (payload: CreateSemesterPayload) => {
    await createSemester.mutateAsync(payload);
    toast.add({
      title: "Semester created",
      description: `${payload.name} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    semesterId: string,
    payload: UpdateSemesterPayload,
  ) => {
    await updateSemester.mutateAsync({ semesterId, payload });
    toast.add({
      title: "Semester updated",
      description: `${payload.name ?? editingSemester?.name ?? "Semester"} has been updated.`,
      type: "success",
    });
    setEditingSemester(null);
  };

  const handleDelete = async (semester: Semester) => {
    if (semester.isCurrent) {
      toast.add({
        title: "Current semester cannot be deleted",
        description: "Set another semester as current before deleting this one.",
        type: "error",
      });
      return;
    }

    if (
      !window.confirm(
        `Delete ${semester.name}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      await deleteSemester.mutateAsync(semester.id);
      toast.add({
        title: "Semester deleted",
        description: `${semester.name} has been removed.`,
        type: "success",
      });
      if (viewingSemesterId === semester.id) setViewingSemesterId(null);
    } catch (requestError) {
      toast.add({
        title: "Unable to delete semester",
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
            Semesters
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            View academic terms and their schedules.
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add semester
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
          placeholder="Search semesters by name or code"
          aria-label="Search semesters"
        />
        <Button type="submit" variant="outline" aria-label="Search">
          <Search aria-hidden="true" className="size-4" />
        </Button>
      </form>

      <SemesterTable
        semesters={semesters}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load semesters.")
            : undefined
        }
        onRetry={() => void refetch()}
        canEdit={permissions.canEdit}
        canDelete={permissions.canDelete}
        isDeletePending={deleteSemester.isPending}
        onView={setViewingSemesterId}
        onEdit={setEditingSemester}
        onDelete={(semester) => void handleDelete(semester)}
      />

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {semestersResponse?.meta.total ?? semesters.length} semesters · Page{" "}
          {semestersResponse?.meta.page ?? page} of {totalPages}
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
        <SemesterForm
          isPending={createSemester.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingSemester && (
        <SemesterForm
          key={editingSemester.id}
          semester={editingSemester}
          isPending={updateSemester.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingSemester(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <Dialog
        open={Boolean(viewingSemesterId)}
        onOpenChange={(open) => {
          if (!open) setViewingSemesterId(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {semesterDetails?.name ?? "Semester details"}
            </DialogTitle>
            <DialogDescription>
              Academic calendar and current status.
            </DialogDescription>
          </DialogHeader>
          {isDetailsPending ? (
            <DetailsSkeleton label="Loading semester details" rows={4} />
          ) : isDetailsError ? (
            <ErrorState
              compact
              title="Unable to load semester details"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load semester details.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : semesterDetails ? (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Code</dt>
                <dd className="font-medium text-slate-900">
                  {semesterDetails.code}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Current semester</dt>
                <dd className="font-medium text-slate-900">
                  {semesterDetails.isCurrent ? "Yes" : "No"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Start date</dt>
                <dd className="font-medium text-slate-900">
                  {formatDate(semesterDetails.startDate)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">End date</dt>
                <dd className="font-medium text-slate-900">
                  {formatDate(semesterDetails.endDate)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="font-medium text-slate-900">
                  {semesterDetails.isActive ? "Active" : "Inactive"}
                </dd>
              </div>
            </dl>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
