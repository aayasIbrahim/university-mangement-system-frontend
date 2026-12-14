"use client";

import {
  useAssignDepartmentAdmin,
  useCreateDepartment,
  useDeleteDepartment,
  useGetAllDepartments,
  useGetDepartmentPrograms,
  useGetSingleDepartment,
  useUpdateDepartment,
} from "@/hooks";
import type { Department } from "@/api/department.api";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  AssignDepartmentAdminZodSchema,
  CreateDepartmentZodSchema,
  UpdateDepartmentZodSchema,
} from "@/validations";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

interface DepartmentFormValues {
  name: string;
  code: string;
  description: string;
}

const emptyDepartment: DepartmentFormValues = {
  name: "",
  code: "",
  description: "",
};

function getValidationMessage(issues: { message: string }[]) {
  return issues.map((issue) => issue.message).join(" ");
}

export default function AdminDepartmentsPage() {
  const {
    data: departmentsResponse,
    isPending,
    isError,
    error,
  } = useGetAllDepartments();
  const createDepartment = useCreateDepartment();
  const updateDepartment = useUpdateDepartment();
  const assignAdmin = useAssignDepartmentAdmin();
  const deleteDepartment = useDeleteDepartment();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createValues, setCreateValues] =
    useState<DepartmentFormValues>(emptyDepartment);
  const [createAdminId, setCreateAdminId] = useState("");
  const [createError, setCreateError] = useState("");

  const [editingDepartment, setEditingDepartment] =
    useState<Department | null>(null);
  const [editValues, setEditValues] =
    useState<DepartmentFormValues>(emptyDepartment);
  const [editIsActive, setEditIsActive] = useState(true);
  const [editError, setEditError] = useState("");

  const [assigningDepartment, setAssigningDepartment] =
    useState<Department | null>(null);
  const [adminId, setAdminId] = useState("");
  const [assignError, setAssignError] = useState("");

  const [viewingDepartmentId, setViewingDepartmentId] = useState<string | null>(
    null,
  );
  const {
    data: departmentDetailsResponse,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
  } = useGetSingleDepartment(viewingDepartmentId ?? "");
  const {
    data: programsResponse,
    isPending: areProgramsPending,
    isError: areProgramsError,
    error: programsError,
  } = useGetDepartmentPrograms(viewingDepartmentId ?? "");

  const departments = departmentsResponse?.data ?? [];
  const departmentDetails = departmentDetailsResponse?.data;
  const programs = programsResponse?.data ?? [];

  const closeCreateDialog = () => {
    setIsCreateOpen(false);
    setCreateValues(emptyDepartment);
    setCreateAdminId("");
    setCreateError("");
  };

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = CreateDepartmentZodSchema.safeParse({
      ...createValues,
      description: createValues.description.trim() || null,
      adminId: createAdminId.trim() || null,
    });

    if (!result.success) {
      setCreateError(getValidationMessage(result.error.issues));
      return;
    }

    try {
      await createDepartment.mutateAsync(result.data);
      toast.add({
        title: "Department created",
        description: `${result.data.name} has been added.`,
        type: "success",
      });
      closeCreateDialog();
    } catch (requestError) {
      setCreateError(
        getApiErrorMessage(requestError, "Unable to create the department."),
      );
    }
  };

  const openEditDialog = (department: Department) => {
    setEditingDepartment(department);
    setEditValues({
      name: department.name,
      code: department.code,
      description: department.description ?? "",
    });
    setEditIsActive(department.isActive);
    setEditError("");
  };

  const handleUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingDepartment) return;

    const result = UpdateDepartmentZodSchema.safeParse({
      ...editValues,
      description: editValues.description.trim() || null,
      isActive: editIsActive,
    });

    if (!result.success) {
      setEditError(getValidationMessage(result.error.issues));
      return;
    }

    try {
      await updateDepartment.mutateAsync({
        departmentId: editingDepartment.id,
        payload: result.data,
      });
      toast.add({
        title: "Department updated",
        description: `${result.data.name ?? editingDepartment.name} has been updated.`,
        type: "success",
      });
      setEditingDepartment(null);
    } catch (requestError) {
      setEditError(
        getApiErrorMessage(requestError, "Unable to update the department."),
      );
    }
  };

  const openAssignDialog = (department: Department) => {
    setAssigningDepartment(department);
    setAdminId(department.adminId ?? "");
    setAssignError("");
  };

  const handleAssignAdmin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!assigningDepartment) return;

    const result = AssignDepartmentAdminZodSchema.safeParse({
      adminId: adminId.trim() || null,
    });

    if (!result.success) {
      setAssignError(getValidationMessage(result.error.issues));
      return;
    }

    try {
      await assignAdmin.mutateAsync({
        departmentId: assigningDepartment.id,
        payload: result.data,
      });
      toast.add({
        title: result.data.adminId ? "Department admin assigned" : "Admin removed",
        description: `${assigningDepartment.name} has been updated.`,
        type: "success",
      });
      setAssigningDepartment(null);
    } catch (requestError) {
      setAssignError(
        getApiErrorMessage(requestError, "Unable to assign the department admin."),
      );
    }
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
        description: getApiErrorMessage(
          requestError,
          "Please try again.",
        ),
        type: "error",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            Super admin workspace
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Departments
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Create departments and manage their details, programs, and admins.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setCreateError("");
            setIsCreateOpen(true);
          }}
          className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
        >
          <Plus aria-hidden="true" className="size-4" />
          Add department
        </Button>
      </header>

      {isError ? (
        <div
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          {getApiErrorMessage(error, "Unable to load departments.")}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Table className="min-w-[760px]">
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="px-4">Department</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Admin ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-32 text-center text-slate-500"
                  >
                    Loading departments…
                  </TableCell>
                </TableRow>
              ) : departments.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-32 text-center text-slate-500"
                  >
                    No departments yet. Add one to get started.
                  </TableCell>
                </TableRow>
              ) : (
                departments.map((department) => (
                  <TableRow key={department.id}>
                    <TableCell className="px-4">
                      <button
                        type="button"
                        onClick={() => setViewingDepartmentId(department.id)}
                        className="flex items-center gap-3 text-left"
                      >
                        <span className="grid size-9 place-items-center rounded-lg bg-[#eaf4ef] text-[#176b5b]">
                          <Building2 aria-hidden="true" className="size-4" />
                        </span>
                        <span>
                          <span className="block font-semibold text-slate-900">
                            {department.name}
                          </span>
                          <span className="block max-w-64 truncate text-xs text-slate-500">
                            {department.description || "No description"}
                          </span>
                        </span>
                      </button>
                    </TableCell>
                    <TableCell className="font-medium text-slate-700">
                      {department.code}
                    </TableCell>
                    <TableCell className="max-w-40 truncate text-slate-600">
                      {department.adminId || "Unassigned"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          department.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {department.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => openEditDialog(department)}
                          aria-label={`Edit ${department.name}`}
                        >
                          <Pencil aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => openAssignDialog(department)}
                          aria-label={`Assign admin to ${department.name}`}
                        >
                          Admin
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          disabled={deleteDepartment.isPending}
                          onClick={() => void handleDelete(department)}
                          aria-label={`Delete ${department.name}`}
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <DepartmentDialog
        open={isCreateOpen}
        title="Create department"
        description="Enter the department information. Admin ID is optional."
        error={createError}
        isPending={createDepartment.isPending}
        onOpenChange={(open) => {
          if (!open) closeCreateDialog();
          else setIsCreateOpen(true);
        }}
        onSubmit={handleCreate}
        submitLabel="Create department"
      >
        <DepartmentFields
          values={createValues}
          onChange={setCreateValues}
          idPrefix="create"
        />
        <Field>
          <FieldLabel htmlFor="create-admin-id">
            Department admin ID (optional)
          </FieldLabel>
          <Input
            id="create-admin-id"
            value={createAdminId}
            onChange={(event) => setCreateAdminId(event.target.value)}
            placeholder="UUID"
            className="h-10 rounded-lg"
          />
        </Field>
      </DepartmentDialog>

      <DepartmentDialog
        open={Boolean(editingDepartment)}
        title="Edit department"
        description="Update the department details and active status."
        error={editError}
        isPending={updateDepartment.isPending}
        onOpenChange={(open) => !open && setEditingDepartment(null)}
        onSubmit={handleUpdate}
        submitLabel="Save changes"
      >
        <DepartmentFields
          values={editValues}
          onChange={setEditValues}
          idPrefix="edit"
        />
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={editIsActive}
            onChange={(event) => setEditIsActive(event.target.checked)}
            className="size-4 accent-[#176b5b]"
          />
          Department is active
        </label>
      </DepartmentDialog>

      <Dialog
        open={Boolean(assigningDepartment)}
        onOpenChange={(open) => !open && setAssigningDepartment(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Assign department admin</DialogTitle>
            <DialogDescription>
              Enter a valid user UUID. Leave blank to remove the current admin.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAssignAdmin} className="space-y-4">
            <Field>
              <FieldLabel htmlFor="assign-admin-id">Admin user ID</FieldLabel>
              <Input
                id="assign-admin-id"
                value={adminId}
                onChange={(event) => setAdminId(event.target.value)}
                placeholder="UUID"
                className="h-10 rounded-lg"
              />
            </Field>
            {assignError && (
              <p role="alert" className="text-sm text-red-700">
                {assignError}
              </p>
            )}
            <DialogFooter>
              <Button
                type="submit"
                disabled={assignAdmin.isPending}
                className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
              >
                {assignAdmin.isPending ? "Saving…" : "Save admin"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(viewingDepartmentId)}
        onOpenChange={(open) => !open && setViewingDepartmentId(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {departmentDetails?.name ?? "Department details"}
            </DialogTitle>
            <DialogDescription>
              Department profile and associated programs.
            </DialogDescription>
          </DialogHeader>
          {isDetailsPending ? (
            <p className="py-6 text-sm text-slate-500">
              Loading department details…
            </p>
          ) : isDetailsError ? (
            <p role="alert" className="py-4 text-sm text-red-700">
              {getApiErrorMessage(
                detailsError,
                "Unable to load department details.",
              )}
            </p>
          ) : departmentDetails ? (
            <div className="space-y-5">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <Detail label="Code" value={departmentDetails.code} />
                <Detail
                  label="Status"
                  value={departmentDetails.isActive ? "Active" : "Inactive"}
                />
                <Detail
                  label="Admin ID"
                  value={departmentDetails.adminId ?? "Unassigned"}
                />
                <Detail
                  label="Description"
                  value={departmentDetails.description || "No description"}
                />
              </dl>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Programs
                </h3>
                {areProgramsPending ? (
                  <p className="mt-2 text-sm text-slate-500">
                    Loading programs…
                  </p>
                ) : areProgramsError ? (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {getApiErrorMessage(
                      programsError,
                      "Unable to load department programs.",
                    )}
                  </p>
                ) : programs.length ? (
                  <ul className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200">
                    {programs.map((program) => (
                      <li
                        key={program.id}
                        className="flex justify-between gap-3 px-3 py-2 text-sm"
                      >
                        <span className="font-medium text-slate-800">
                          {program.name}
                        </span>
                        {program.code && (
                          <span className="text-slate-500">{program.code}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate-500">
                    No programs associated with this department.
                  </p>
                )}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function DepartmentFields({
  values,
  onChange,
  idPrefix,
}: {
  values: DepartmentFormValues;
  onChange: (values: DepartmentFormValues) => void;
  idPrefix: string;
}) {
  const updateField = (field: keyof DepartmentFormValues, value: string) => {
    onChange({ ...values, [field]: value });
  };

  return (
    <>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-name`}>Department name</FieldLabel>
        <Input
          id={`${idPrefix}-name`}
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
          minLength={2}
          maxLength={120}
          className="h-10 rounded-lg"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-code`}>Department code</FieldLabel>
        <Input
          id={`${idPrefix}-code`}
          value={values.code}
          onChange={(event) => updateField("code", event.target.value)}
          required
          minLength={2}
          maxLength={20}
          className="h-10 rounded-lg"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-description`}>Description</FieldLabel>
        <Textarea
          id={`${idPrefix}-description`}
          value={values.description}
          onChange={(event) => updateField("description", event.target.value)}
          maxLength={1000}
          className="rounded-lg"
        />
      </Field>
    </>
  );
}

function DepartmentDialog({
  open,
  title,
  description,
  error,
  isPending,
  onOpenChange,
  onSubmit,
  submitLabel,
  children,
}: {
  open: boolean;
  title: string;
  description: string;
  error: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          {children}
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              disabled={isPending}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Saving…" : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-all font-medium text-slate-900">{value}</dd>
    </div>
  );
}
