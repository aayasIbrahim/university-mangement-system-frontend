"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useGetAdminUsers, useGetMe, useUpdateAdminUserRole } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { AdminUser, Role, UserStatus } from "@/types";
import { Role as UserRoles, UserStatus as UserStatuses } from "@/types";
import type { ListUsersQuery } from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

const fullName = (user: AdminUser) =>
  [user.firstName, user.middleName, user.lastName].filter(Boolean).join(" ");

export default function AdminUsersModule() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "">("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "">("");
  const [roleDrafts, setRoleDrafts] = useState<Record<string, Role>>({});

  const query: ListUsersQuery = {
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
    ...(roleFilter ? { role: roleFilter } : {}),
    ...(statusFilter ? { status: statusFilter } : {}),
  };
  const {
    data: usersResponse,
    isPending,
    isError,
    error,
  } = useGetAdminUsers(query);
  const { data: currentUserResponse } = useGetMe();
  const updateRole = useUpdateAdminUserRole();

  const users = usersResponse?.data ?? [];
  const totalPages = Math.max(usersResponse?.meta.totalPages ?? 1, 1);
  const currentUserId = currentUserResponse?.data?.id;

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const handleUpdateRole = async (user: AdminUser) => {
    const role = roleDrafts[user.id] ?? user.role;
    if (role === user.role) return;
    if (!window.confirm(`Change ${fullName(user)}'s role to ${role}?`)) return;

    try {
      await updateRole.mutateAsync({ userId: user.id, payload: { role } });
      setRoleDrafts((current) => {
        const next = { ...current };
        delete next[user.id];
        return next;
      });
      toast.add({
        title: "User role updated",
        description: `${fullName(user)} now has the ${role.replaceAll("_", " ")} role.`,
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to update role",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
          Super admin workspace
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          User management
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Search accounts and update their assigned system roles.
        </p>
      </header>

      <div className="flex flex-col gap-3 lg:flex-row">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setSearchTerm(searchInput.trim());
          }}
          className="flex max-w-lg flex-1 gap-2"
        >
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search users by name or email"
            aria-label="Search users"
          />
          <Button type="submit" variant="outline" aria-label="Search users">
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
        <select
          value={roleFilter}
          onChange={(event) => {
            setPage(1);
            setRoleFilter(event.target.value as Role | "");
          }}
          aria-label="Filter by role"
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="">All roles</option>
          {Object.values(UserRoles).map((role) => (
            <option key={role} value={role}>
              {role.replaceAll("_", " ")}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(event) => {
            setPage(1);
            setStatusFilter(event.target.value as UserStatus | "");
          }}
          aria-label="Filter by account status"
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="">All statuses</option>
          {Object.values(UserStatuses).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {isError ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {getApiErrorMessage(error, "Unable to load users.")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Email verified</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {isPending ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    Loading users…
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isSelf = user.id === currentUserId;
                  const role = roleDrafts[user.id] ?? user.role;
                  return (
                    <tr key={user.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">
                        <span className="block font-medium text-slate-900">
                          {fullName(user)}
                        </span>
                        <span className="text-xs text-slate-500">
                          {user.id}
                          {isSelf ? " · You" : ""}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <span className="block">{user.email}</span>
                        <span className="text-xs">{user.phone ?? "No phone"}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            user.status === UserStatuses.ACTIVE
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {user.emailVerified ? "Yes" : "No"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={role}
                          disabled={isSelf}
                          onChange={(event) =>
                            setRoleDrafts((current) => ({
                              ...current,
                              [user.id]: event.target.value as Role,
                            }))
                          }
                          aria-label={`Role for ${fullName(user)}`}
                          className="h-9 rounded-md border border-slate-200 bg-white px-2 text-xs disabled:bg-slate-100"
                        >
                          {Object.values(UserRoles).map((option) => (
                            <option key={option} value={option}>
                              {option.replaceAll("_", " ")}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={
                            isSelf ||
                            role === user.role ||
                            updateRole.isPending
                          }
                          onClick={() => void handleUpdateRole(user)}
                        >
                          Save role
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {usersResponse?.meta.total ?? users.length} users · Page{" "}
          {usersResponse?.meta.page ?? page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1 || isPending}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages || isPending}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
