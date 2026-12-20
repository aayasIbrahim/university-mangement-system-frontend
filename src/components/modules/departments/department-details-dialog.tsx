import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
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
  onRetry?: () => void;
  areProgramsPending: boolean;
  programsErrorMessage?: string;
  onRetryPrograms?: () => void;
  onOpenChange: (open: boolean) => void;
}

export function DepartmentDetailsDialog({
  open,
  department,
  programs,
  isPending,
  errorMessage,
  onRetry,
  areProgramsPending,
  programsErrorMessage,
  onRetryPrograms,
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
          <DetailsSkeleton label="Loading department details" rows={4} />
        ) : errorMessage ? (
          <ErrorState
            compact
            title="Unable to load department details"
            message={errorMessage}
            onRetry={onRetry}
          />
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
                <div className="mt-2">
                  <DetailsSkeleton label="Loading programs" rows={2} />
                </div>
              ) : programsErrorMessage ? (
                <div className="mt-2">
                  <ErrorState
                    compact
                    title="Unable to load programs"
                    message={programsErrorMessage}
                    onRetry={onRetryPrograms}
                  />
                </div>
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
