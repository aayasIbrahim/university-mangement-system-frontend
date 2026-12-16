import { useState } from "react";
import { Pencil } from "lucide-react";
import type { AttendanceRecord, AttendanceStatus } from "@/types";
import { AttendanceStatus as AttendanceStatuses } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface AttendanceRecordsTableProps {
  records: AttendanceRecord[];
  isPending: boolean;
  errorMessage?: string;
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
  canEdit,
  isUpdatePending,
  onUpdate,
}: AttendanceRecordsTableProps) {
  const [edits, setEdits] = useState<Record<string, AttendanceStatus>>({});

  if (errorMessage) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        {errorMessage}
      </div>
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
            <TableRow>
              <TableCell
                colSpan={canEdit ? 5 : 4}
                className="h-28 text-center text-slate-500"
              >
                Loading attendance…
              </TableCell>
            </TableRow>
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
                      <select
                        value={status}
                        onChange={(event) =>
                          setEdits((current) => ({
                            ...current,
                            [record.id]: event.target
                              .value as AttendanceStatus,
                          }))
                        }
                        className="h-9 rounded-md border border-slate-200 bg-white px-2 text-sm"
                        aria-label={`Attendance status for ${getStudentName(record)}`}
                      >
                        {Object.values(AttendanceStatuses).map((option) => (
                          <option key={option} value={option}>
                            {option.charAt(0) + option.slice(1).toLowerCase()}
                          </option>
                        ))}
                      </select>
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
