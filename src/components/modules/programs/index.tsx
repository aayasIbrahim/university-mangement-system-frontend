"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import type { Department, Program } from "@/types";
import {
  useCreateProgram,
  useDeleteProgram,
  useGetAllDepartments,
  useGetAllPrograms,
  useGetSingleProgram,
  useUpdateProgram,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import type {
  CreateProgramPayload,
  UpdateProgramPayload,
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
import { ProgramForm } from "@/components/forms/programs/program-form";
import { ProgramTable } from "./program-table";

type ProgramsModuleMode = "superadmin" | "registrar" | "departmentAdmin";

interface ProgramsModuleProps {
  mode: ProgramsModuleMode;
}

const permissionsByMode = {
  superadmin: { canCreate: true, canEdit: true, canDelete: true },
  registrar: { canCreate: true, canEdit: true, canDelete: false },
  departmentAdmin: { canCreate: false, canEdit: true, canDelete: false },
} satisfies Record<
  ProgramsModuleMode,
  { canCreate: boolean; canEdit: boolean; canDelete: boolean }
>;

const workspaceLabels: Record<ProgramsModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
};

export default function ProgramsModule({ mode }: ProgramsModuleProps) {
  const permissions = permissionsByMode[mode];
  const {
    data: programsResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllPrograms();
  const {
    data: departmentsResponse,
    isError: isDepartmentsError,
    error: departmentsError,
  } = useGetAllDepartments();
  const createProgram = useCreateProgram();
  const updateProgram = useUpdateProgram();
  const deleteProgram = useDeleteProgram();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [viewingProgramId, setViewingProgramId] = useState<string | null>(null);

  const {
    data: programDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleProgram(viewingProgramId ?? "");

  const programs = programsResponse?.data ?? [];
  const departments = departmentsResponse?.data ?? [];
  const departmentNames = new Map(
    departments.map((department: Department) => [
      department.id,
      department.name,
    ]),
  );
  const programDetails = programDetailsResponse?.data;

  const handleCreate = async (payload: CreateProgramPayload) => {
    await createProgram.mutateAsync(payload);
    toast.add({
      title: "Program created",
      description: `${payload.name} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    programId: string,
    payload: UpdateProgramPayload,
  ) => {
    await updateProgram.mutateAsync({ programId, payload });
    toast.add({
      title: "Program updated",
      description: `${payload.name ?? editingProgram?.name ?? "Program"} has been updated.`,
      type: "success",
    });
    setEditingProgram(null);
  };

  const handleDelete = async (program: Program) => {
    if (
      !window.confirm(
        `Delete ${program.name}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      await deleteProgram.mutateAsync(program.id);
      toast.add({
        title: "Program deleted",
        description: `${program.name} has been removed.`,
        type: "success",
      });
      if (viewingProgramId === program.id) {
        setViewingProgramId(null);
      }
    } catch (requestError) {
      toast.add({
        title: "Unable to delete program",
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
            Programs
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            View academic programs
            {permissions.canCreate ? ", create new programs," : ""}
            {permissions.canEdit ? " and update program details." : "."}
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add program
          </Button>
        )}
      </header>

      <ProgramTable
        programs={programs}
        departmentNames={departmentNames}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load programs.")
            : undefined
        }
        onRetry={() => void refetch()}
        isDeletePending={deleteProgram.isPending}
        canEdit={permissions.canEdit}
        canDelete={permissions.canDelete}
        onView={setViewingProgramId}
        onEdit={setEditingProgram}
        onDelete={(program) => void handleDelete(program)}
      />

      {isCreateOpen && (
        <ProgramForm
          departments={departments}
          departmentsErrorMessage={
            isDepartmentsError
              ? getApiErrorMessage(
                  departmentsError,
                  "Unable to load departments.",
                )
              : undefined
          }
          isPending={createProgram.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingProgram && (
        <ProgramForm
          key={editingProgram.id}
          program={editingProgram}
          departments={departments}
          isPending={updateProgram.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingProgram(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <Dialog
        open={Boolean(viewingProgramId)}
        onOpenChange={(open) => {
          if (!open) setViewingProgramId(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {programDetails?.name ?? "Program details"}
            </DialogTitle>
            <DialogDescription>
              Academic program information.
            </DialogDescription>
          </DialogHeader>
          {isDetailsPending ? (
            <DetailsSkeleton label="Loading program details" rows={4} />
          ) : isDetailsError ? (
            <ErrorState
              compact
              title="Unable to load program details"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load program details.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : programDetails ? (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Code</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.code}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Department</dt>
                <dd className="font-medium text-slate-900">
                  {departmentNames.get(programDetails.departmentId) ??
                    programDetails.departmentId}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Degree</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.degree || "Not specified"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Duration</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.durationYears
                    ? `${programDetails.durationYears} years`
                    : "Not specified"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Total credits</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.totalCredits}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Type</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.type.replaceAll("_", " ")}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="font-medium text-slate-900">
                  {programDetails.isActive ? "Active" : "Inactive"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-slate-500">Description</dt>
                <dd className="whitespace-pre-wrap font-medium text-slate-900">
                  {programDetails.description || "No description"}
                </dd>
              </div>
            </dl>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
