import { useState } from "react";
import { Pencil } from "lucide-react";
import type { AttendanceRecord, AttendanceStatus } from "@/types";
import { AttendanceStatus as AttendanceStatuses } from "@/types";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { SelectField } from "@/components/ui/select-field";

const statusOptions = Object.values(AttendanceStatuses).map((option) => ({
  value: option,
  label: option.charAt(0) + option.slice(1).toLowerCase(),
}));

interface AttendanceRecordsTableProps {
  records: AttendanceRecord[];
  isPending: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  canEdit: boolean;
  isUpdatePending: boolean;
  onUpdate: (record: AttendanceRecord, status: AttendanceStatus) => void;
}

function getStudentName(record: AttendanceRecord) {
  const name = [
    record.student?.user?.firstName,
    record.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    name ||
    record.student?.studentIdNo ||
    record.studentId
  );
}

export function AttendanceRecordsTable({
  records,
  isPending,
  errorMessage,
  onRetry,
  canEdit,
  isUpdatePending,
  onUpdate,
}: AttendanceRecordsTableProps) {
  const [edits, setEdits] = useState<Record<string, AttendanceStatus>>({});

  if (errorMessage) {
    return (
      <ErrorState
        compact
        title="Unable to load records"
        message={errorMessage}
        onRetry={onRetry}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Table className="min-w-[700px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Student</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Remarks</TableHead>
            <TableHead>Date</TableHead>
            {canEdit && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <TableSkeleton
              columns={canEdit ? 5 : 4}
              label="Loading attendance…"
            />
          ) : records.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={canEdit ? 5 : 4}
                className="h-28 text-center text-slate-500"
              >
                No attendance records found.
              </TableCell>
            </TableRow>
          ) : (
            records.map((record) => {
              const status = edits[record.id] ?? record.status;
              return (
                <TableRow key={record.id}>
                  <TableCell className="px-4">
                    <div className="font-medium text-slate-900">
                      {getStudentName(record)}
                    </div>
                    {record.student?.user?.email && (
                      <div className="text-xs text-slate-500">
                        {record.student.user.email}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {canEdit ? (
                      <SelectField
                        value={status}
                        options={statusOptions}
                        placeholder="Status"
                        aria-label={`Attendance status for ${getStudentName(record)}`}
                        onValueChange={(value) =>
                          setEdits((current) => ({
                            ...current,
                            [record.id]: value as AttendanceStatus,
                          }))
                        }
                        triggerClassName="h-9 w-36 px-2 text-xs"
                      />
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {status}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-64 truncate text-slate-600">
                    {record.remarks || "—"}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {record.classSession?.date
                      ? new Date(record.classSession.date).toLocaleDateString()
                      : record.createdAt
                        ? new Date(record.createdAt).toLocaleDateString()
                        : "—"}
                  </TableCell>
                  {canEdit && (
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="outline"
                        disabled={
                          isUpdatePending || status === record.status
                        }
                        onClick={() => onUpdate(record, status)}
                        aria-label={`Save attendance for ${getStudentName(record)}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
