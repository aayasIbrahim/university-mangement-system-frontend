import type { Department, DepartmentProgram } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DepartmentDetailsDialogProps {
  open: boolean;
  department?: Department;
  programs: DepartmentProgram[];
  isPending: boolean;
  errorMessage?: string;
  areProgramsPending: boolean;
  programsErrorMessage?: string;
  onOpenChange: (open: boolean) => void;
}

export function DepartmentDetailsDialog({
  open,
  department,
  programs,
  isPending,
  errorMessage,
  areProgramsPending,
  programsErrorMessage,
  onOpenChange,
}: DepartmentDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{department?.name ?? "Department details"}</DialogTitle>
          <DialogDescription>
            Department profile and associated programs.
          </DialogDescription>
        </DialogHeader>
        {isPending ? (
          <p className="py-6 text-sm text-slate-500">
            Loading department details…
          </p>
        ) : errorMessage ? (
          <p role="alert" className="py-4 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : department ? (
          <div className="space-y-5">
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <Detail label="Code" value={department.code} />
              <Detail
                label="Status"
                value={department.isActive ? "Active" : "Inactive"}
              />
              <Detail label="Admin ID" value={department.adminId ?? "Unassigned"} />
              <Detail
                label="Description"
                value={department.description || "No description"}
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
              ) : programsErrorMessage ? (
                <p role="alert" className="mt-2 text-sm text-red-700">
                  {programsErrorMessage}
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
