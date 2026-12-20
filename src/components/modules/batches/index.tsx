"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import type { Batch } from "@/types";
import {
  parsePageParam,
  useCreateBatch,
  useDeleteBatch,
  useGetAllBatches,
  useGetAllPrograms,
  useGraduateBatch,
  usePromoteBatch,
  useUpdateBatch,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type {
  CreateBatchPayload,
  UpdateBatchPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { BatchForm } from "@/components/forms/batches/batch-form";
import { BatchDetailsDialog } from "./batch-details-dialog";
import { BatchTable } from "./batch-table";

type BatchesModuleMode = "superadmin" | "registrar" | "departmentAdmin";

interface BatchesModuleProps {
  mode: BatchesModuleMode;
}

const permissionsByMode = {
  superadmin: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canAdvance: true,
  },
  registrar: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canAdvance: true,
  },
  departmentAdmin: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canAdvance: false,
  },
} satisfies Record<
  BatchesModuleMode,
  {
    canCreate: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canAdvance: boolean;
  }
>;

const workspaceLabels: Record<BatchesModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
};

const BATCHES_URL_DEFAULTS = { page: "1" };

export default function BatchesModule({ mode }: BatchesModuleProps) {
  const permissions = permissionsByMode[mode];
  const [urlState, setUrlState] = useUrlState(BATCHES_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const {
    data: batchesResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllBatches({ page, limit: 20 });
  const {
    data: programsResponse,
    isError: isProgramsError,
    error: programsError,
  } = useGetAllPrograms();
  const createBatch = useCreateBatch();
  const updateBatch = useUpdateBatch();
  const deleteBatch = useDeleteBatch();
  const promoteBatch = usePromoteBatch();
  const graduateBatch = useGraduateBatch();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<Batch | null>(null);
  const [viewingBatchId, setViewingBatchId] = useState<string | null>(null);

  const batches = batchesResponse?.data ?? [];
  const programs = programsResponse?.data ?? [];
  const totalPages = Math.max(batchesResponse?.meta.totalPages ?? 1, 1);

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const handleCreate = async (payload: CreateBatchPayload) => {
    await createBatch.mutateAsync(payload);
    toast.add({
      title: "Batch created",
      description: `${payload.name} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    batchId: string,
    payload: UpdateBatchPayload,
  ) => {
    await updateBatch.mutateAsync({ batchId, payload });
    toast.add({
      title: "Batch updated",
      description: `${payload.name ?? editingBatch?.name ?? "Batch"} has been updated.`,
      type: "success",
    });
    setEditingBatch(null);
  };

  const handleDelete = async (batch: Batch) => {
    if (
      !window.confirm(
        `Delete ${batch.name}? Batches with students cannot be deleted.`,
      )
    ) {
      return;
    }

    try {
      await deleteBatch.mutateAsync(batch.id);
      toast.add({
        title: "Batch deleted",
        description: `${batch.name} has been removed.`,
        type: "success",
      });
      if (viewingBatchId === batch.id) setViewingBatchId(null);
    } catch (requestError) {
      toast.add({
        title: "Unable to delete batch",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const handlePromote = async (batch: Batch) => {
    try {
      await promoteBatch.mutateAsync(batch.id);
      toast.add({
        title: "Batch promoted",
        description: `${batch.name} has advanced to the next semester.`,
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to promote batch",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const handleGraduate = async (batch: Batch) => {
    if (
      !window.confirm(
        `Graduate ${batch.name}? Active students in this batch will also be marked as graduated.`,
      )
    ) {
      return;
    }

    try {
      await graduateBatch.mutateAsync(batch.id);
      toast.add({
        title: "Batch graduated",
        description: `${batch.name} and its active students have been graduated.`,
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to graduate batch",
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
            Batches
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Create batches, manage academic progress, and review enrolled
            students.
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add batch
          </Button>
        )}
      </header>

      <BatchTable
        batches={batches}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load batches.")
            : undefined
        }
        onRetry={() => void refetch()}
        canEdit={permissions.canEdit}
        canDelete={permissions.canDelete}
        canAdvance={permissions.canAdvance}
        isDeletePending={deleteBatch.isPending}
        isPromotePending={promoteBatch.isPending}
        isGraduatePending={graduateBatch.isPending}
        onView={setViewingBatchId}
        onEdit={setEditingBatch}
        onDelete={(batch) => void handleDelete(batch)}
        onPromote={(batch) => void handlePromote(batch)}
        onGraduate={(batch) => void handleGraduate(batch)}
      />

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {batchesResponse?.meta.total ?? batches.length} batches · Page{" "}
          {batchesResponse?.meta.page ?? page} of {totalPages}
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
        <BatchForm
          programs={programs}
          programsErrorMessage={
            isProgramsError
              ? getApiErrorMessage(programsError, "Unable to load programs.")
              : undefined
          }
          isPending={createBatch.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingBatch && (
        <BatchForm
          key={editingBatch.id}
          batch={editingBatch}
          programs={programs}
          programsErrorMessage={
            isProgramsError
              ? getApiErrorMessage(programsError, "Unable to load programs.")
              : undefined
          }
          isPending={updateBatch.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingBatch(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <BatchDetailsDialog
        batchId={viewingBatchId}
        onOpenChange={(open) => {
          if (!open) setViewingBatchId(null);
        }}
      />
    </section>
  );
}
