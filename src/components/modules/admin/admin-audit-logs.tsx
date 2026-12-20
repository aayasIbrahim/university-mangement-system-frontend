"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { parsePageParam, useGetAdminAuditLogs, useUrlState } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { AuditLog } from "@/types";
import type { ListAuditLogsQuery } from "@/validations";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function actorName(log: AuditLog) {
  return (
    [log.actor.firstName, log.actor.lastName].filter(Boolean).join(" ") ||
    log.actor.email
  );
}

function jsonLabel(value: unknown) {
  if (value === null || value === undefined) return "—";
  return JSON.stringify(value, null, 2) ?? "—";
}

const ADMIN_AUDIT_LOGS_URL_DEFAULTS = {
  page: "1",
  action: "",
  entity: "",
  entityId: "",
};

export default function AdminAuditLogsModule() {
  const [urlState, setUrlState] = useUrlState(ADMIN_AUDIT_LOGS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const actionFilter = urlState.action;
  const entityFilter = urlState.entity;
  const entityIdFilter = urlState.entityId;
  const [actionInput, setActionInput] = useState(actionFilter);
  const [entityInput, setEntityInput] = useState(entityFilter);
  const [entityIdInput, setEntityIdInput] = useState(entityIdFilter);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  useEffect(() => {
    setActionInput(actionFilter);
    setEntityInput(entityFilter);
    setEntityIdInput(entityIdFilter);
  }, [actionFilter, entityFilter, entityIdFilter]);

  const query: ListAuditLogsQuery = {
    page,
    limit: 20,
    ...(actionFilter ? { action: actionFilter } : {}),
    ...(entityFilter ? { entity: entityFilter } : {}),
    ...(entityIdFilter ? { entityId: entityIdFilter } : {}),
  };
  const {
    data: logsResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAdminAuditLogs(query);

  const logs = logsResponse?.data ?? [];
  const totalPages = Math.max(logsResponse?.meta.totalPages ?? 1, 1);

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
          Super admin workspace
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Audit logs
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Review administrator actions and inspect the recorded before/after
          values.
        </p>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setUrlState({
            page: null,
            action: actionInput.trim(),
            entity: entityInput.trim(),
            entityId: entityIdInput.trim(),
          });
        }}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
      >
        <Input
          value={actionInput}
          onChange={(event) => setActionInput(event.target.value)}
          placeholder="Filter by action"
          aria-label="Filter audit logs by action"
        />
        <Input
          value={entityInput}
          onChange={(event) => setEntityInput(event.target.value)}
          placeholder="Filter by entity"
          aria-label="Filter audit logs by entity"
        />
        <Input
          value={entityIdInput}
          onChange={(event) => setEntityIdInput(event.target.value)}
          placeholder="Filter by entity ID"
          aria-label="Filter audit logs by entity ID"
        />
        <Button type="submit" variant="outline" aria-label="Apply audit filters">
          <Search aria-hidden="true" className="size-4" />
          Filter
        </Button>
      </form>

      {isError ? (
        <ErrorState
          compact
          title="Unable to load audit logs"
          message={getApiErrorMessage(error, "Unable to load audit logs.")}
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-medium">Action</th>
                <th className="px-4 py-3 font-medium">Entity</th>
                <th className="px-4 py-3 font-medium">Actor</th>
                <th className="px-4 py-3 font-medium">IP address</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 text-right font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {isPending ? (
                <TableSkeleton columns={6} label="Loading audit logs…" />
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No audit logs found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <span className="font-medium text-slate-900">
                        {log.action.replaceAll("_", " ")}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {log.id}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <span className="block">{log.entity}</span>
                      <span className="text-xs text-slate-500">
                        {log.entityId ?? "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="block text-slate-800">
                        {actorName(log)}
                      </span>
                      <span className="text-xs text-slate-500">
                        {log.actor.role.replaceAll("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {log.ipAddress ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setSelectedLog(log)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {logsResponse?.meta.total ?? logs.length} records · Page{" "}
          {logsResponse?.meta.page ?? page} of {totalPages}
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

      <Dialog
        open={Boolean(selectedLog)}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedLog?.action.replaceAll("_", " ") ?? "Audit entry"}
            </DialogTitle>
            <DialogDescription>
              {selectedLog
                ? `${selectedLog.entity}${selectedLog.entityId ? ` · ${selectedLog.entityId}` : ""} · ${new Date(selectedLog.createdAt).toLocaleString()}`
                : "Recorded system change details."}
            </DialogDescription>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Actor</dt>
                  <dd className="font-medium text-slate-900">
                    {actorName(selectedLog)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Role</dt>
                  <dd className="font-medium text-slate-900">
                    {selectedLog.actor.role.replaceAll("_", " ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">IP address</dt>
                  <dd className="font-medium text-slate-900">
                    {selectedLog.ipAddress ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">User agent</dt>
                  <dd className="break-all font-medium text-slate-900">
                    {selectedLog.userAgent ?? "—"}
                  </dd>
                </div>
              </dl>
              <JsonPanel title="Before" value={selectedLog.before} />
              <JsonPanel title="After" value={selectedLog.after} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function JsonPanel({ title, value }: { title: string; value: unknown }) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <pre className="max-h-64 overflow-auto rounded-lg bg-slate-950 p-3 text-xs leading-5 text-slate-100">
        {jsonLabel(value)}
      </pre>
    </section>
  );
}
