"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import type { Department } from "@/types";
import {
  useAssignDepartmentAdmin,
  useCreateDepartment,
  useDeleteDepartment,
  useGetAllDepartments,
  useGetDepartmentPrograms,
  useGetSingleDepartment,
  useUpdateDepartment,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type {
  AssignDepartmentAdminPayload,
  CreateDepartmentPayload,
  UpdateDepartmentPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { AssignDepartmentAdminForm } from "@/components/forms/departments/assign-department-admin-form";
import { CreateDepartmentForm } from "@/components/forms/departments/create-department-form";
import { EditDepartmentForm } from "@/components/forms/departments/edit-department-form";
import { DepartmentDetailsDialog } from "./department-details-dialog";
import { DepartmentTable } from "./department-table";

interface DepartmentsModuleProps {
  mode?: "admin" | "registrar";
}

export default function DepartmentsModule({
  mode = "admin",
}: DepartmentsModuleProps) {
  const isRegistrar = mode === "registrar";
  const {
    data: departmentsResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllDepartments();
  const createDepartment = useCreateDepartment();
  const updateDepartment = useUpdateDepartment();
  const assignAdmin = useAssignDepartmentAdmin();
  const deleteDepartment = useDeleteDepartment();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] =
    useState<Department | null>(null);
  const [assigningDepartment, setAssigningDepartment] =
    useState<Department | null>(null);
  const [viewingDepartmentId, setViewingDepartmentId] = useState<string | null>(
    null,
  );

  const {
    data: departmentDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleDepartment(viewingDepartmentId ?? "");
  const {
    data: programsResponse,
    isPending: areProgramsPending,
    isError: areProgramsError,
    error: programsError,
    refetch: refetchPrograms,
  } = useGetDepartmentPrograms(viewingDepartmentId ?? "");

  const departments = departmentsResponse?.data ?? [];
  const departmentDetails = departmentDetailsResponse?.data;
  const programs = programsResponse?.data ?? [];

  const handleCreate = async (payload: CreateDepartmentPayload) => {
    await createDepartment.mutateAsync(payload);
    toast.add({
      title: "Department created",
      description: `${payload.name} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    departmentId: string,
    payload: UpdateDepartmentPayload,
  ) => {
    await updateDepartment.mutateAsync({ departmentId, payload });
    toast.add({
      title: "Department updated",
      description: `${payload.name ?? editingDepartment?.name ?? "Department"} has been updated.`,
      type: "success",
    });
    setEditingDepartment(null);
  };

  const handleAssignAdmin = async (payload: AssignDepartmentAdminPayload) => {
    if (!assigningDepartment) return;

    await assignAdmin.mutateAsync({
      departmentId: assigningDepartment.id,
      payload,
    });
    toast.add({
      title: payload.adminId
        ? "Department admin assigned"
        : "Admin removed",
      description: `${assigningDepartment.name} has been updated.`,
      type: "success",
    });
    setAssigningDepartment(null);
  };

  const handleDelete = async (department: Department) => {
    if (
      !window.confirm(
        `Delete ${department.name}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      await deleteDepartment.mutateAsync(department.id);
      toast.add({
        title: "Department deleted",
        description: `${department.name} has been removed.`,
        type: "success",
      });
      if (viewingDepartmentId === department.id) {
        setViewingDepartmentId(null);
      }
    } catch (requestError) {
      toast.add({
        title: "Unable to delete department",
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
            {isRegistrar ? "Registrar workspace" : "Super admin workspace"}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Departments
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {isRegistrar
              ? "Create departments, view details, and manage department admins."
              : "Create departments and manage their details, programs, and admins."}
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
        >
          <Plus aria-hidden="true" className="size-4" />
          Add department
        </Button>
      </header>

      <DepartmentTable
        departments={departments}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load departments.")
            : undefined
        }
        onRetry={() => void refetch()}
        isDeletePending={deleteDepartment.isPending}
        canEdit={!isRegistrar}
        canDelete={!isRegistrar}
        emptyMessage={
          isRegistrar
            ? "No departments found."
            : "No departments yet. Add one to get started."
        }
        onView={setViewingDepartmentId}
        onEdit={setEditingDepartment}
        onAssignAdmin={setAssigningDepartment}
        onDelete={(department) => void handleDelete(department)}
      />

      <CreateDepartmentForm
        open={isCreateOpen}
        isPending={createDepartment.isPending}
        onOpenChange={setIsCreateOpen}
        onSubmit={handleCreate}
      />

      {!isRegistrar && editingDepartment && (
        <EditDepartmentForm
          department={editingDepartment}
          isPending={updateDepartment.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingDepartment(null);
          }}
          onSubmit={handleUpdate}
        />
      )}

      {assigningDepartment && (
        <AssignDepartmentAdminForm
          open
          initialAdminId={assigningDepartment.adminId}
          departmentName={assigningDepartment.name}
          isPending={assignAdmin.isPending}
          onOpenChange={(open) => {
            if (!open) setAssigningDepartment(null);
          }}
          onSubmit={handleAssignAdmin}
        />
      )}

      <DepartmentDetailsDialog
        open={Boolean(viewingDepartmentId)}
        department={departmentDetails}
        programs={programs}
        isPending={isDetailsPending}
        errorMessage={
          isDetailsError
            ? getApiErrorMessage(
                detailsError,
                "Unable to load department details.",
              )
            : undefined
        }
        onRetry={() => void refetchDetails()}
        areProgramsPending={areProgramsPending}
        programsErrorMessage={
          areProgramsError
            ? getApiErrorMessage(
                programsError,
                "Unable to load department programs.",
              )
            : undefined
        }
        onRetryPrograms={() => void refetchPrograms()}
        onOpenChange={(open) => {
          if (!open) setViewingDepartmentId(null);
        }}
      />
    </section>
  );
}
