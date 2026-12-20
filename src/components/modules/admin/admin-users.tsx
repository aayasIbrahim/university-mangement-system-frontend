"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import {
  parsePageParam,
  useGetAdminUsers,
  useGetMe,
  useUpdateAdminUserRole,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { AdminUser, Role, UserStatus } from "@/types";
import { Role as UserRoles, UserStatus as UserStatuses } from "@/types";
import type { ListUsersQuery } from "@/validations";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";

const fullName = (user: AdminUser) =>
  [user.firstName, user.middleName, user.lastName].filter(Boolean).join(" ");

const ADMIN_USERS_URL_DEFAULTS = {
  page: "1",
  search: "",
  role: "",
  status: "",
};

const isRole = (value: string): value is Role =>
  (Object.values(UserRoles) as string[]).includes(value);

const isUserStatus = (value: string): value is UserStatus =>
  (Object.values(UserStatuses) as string[]).includes(value);

export default function AdminUsersModule() {
  const [urlState, setUrlState] = useUrlState(ADMIN_USERS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const roleFilter = isRole(urlState.role) ? urlState.role : "";
  const statusFilter = isUserStatus(urlState.status) ? urlState.status : "";
  const [searchInput, setSearchInput] = useState(searchTerm);
  const [roleDrafts, setRoleDrafts] = useState<Record<string, Role>>({});

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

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
    refetch,
  } = useGetAdminUsers(query);
  const { data: currentUserResponse } = useGetMe();
  const updateRole = useUpdateAdminUserRole();

  const users = usersResponse?.data ?? [];
  const totalPages = Math.max(usersResponse?.meta.totalPages ?? 1, 1);
  const currentUserId = currentUserResponse?.data?.id;

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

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
            setUrlState({ page: null, search: searchInput.trim() });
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
        <SelectField
          value={roleFilter || "ALL"}
          options={[
            { value: "ALL", label: "All roles" },
            ...Object.values(UserRoles).map((role) => ({
              value: role,
              label: role.replaceAll("_", " "),
            })),
          ]}
          placeholder="All roles"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              role: value === "ALL" ? "" : (value as Role),
            });
          }}
          aria-label="Filter by role"
          triggerClassName="h-10 w-full lg:w-48"
        />
        <SelectField
          value={statusFilter || "ALL"}
          options={[
            { value: "ALL", label: "All statuses" },
            ...Object.values(UserStatuses).map((status) => ({
              value: status,
              label: status,
            })),
          ]}
          placeholder="All statuses"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              status: value === "ALL" ? "" : (value as UserStatus),
            });
          }}
          aria-label="Filter by account status"
          triggerClassName="h-10 w-full lg:w-44"
        />
      </div>

      {isError ? (
        <ErrorState
          compact
          title="Unable to load users"
          message={getApiErrorMessage(error, "Unable to load users.")}
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Table className="min-w-[1200px] text-left text-sm">
            <TableHeader className="bg-slate-50 text-slate-600">
              <TableRow className="hover:bg-slate-50">
                <TableHead className="whitespace-nowrap px-4 py-3 font-medium">
                  User
                </TableHead>
                <TableHead className="whitespace-nowrap px-4 py-3 font-medium">
                  Contact
                </TableHead>
                <TableHead className="whitespace-nowrap px-4 py-3 font-medium">
                  Status
                </TableHead>
                <TableHead className="px-4 py-3 font-medium">
                  Email verified
                </TableHead>
                <TableHead className="whitespace-nowrap px-4 py-3 font-medium">
                  Role
                </TableHead>
                <TableHead className="px-4 py-3 text-right font-medium">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                <TableSkeleton columns={6} label="Loading users…" />
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No users found.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => {
                  const isSelf = user.id === currentUserId;
                  const role = roleDrafts[user.id] ?? user.role;
                  return (
                    <TableRow key={user.id}>
                      <TableCell className="px-4 py-3">
                        <span className="block font-medium text-slate-900">
                          {fullName(user)}
                        </span>
                        <span className="text-xs text-slate-500">
                          {user.id}
                          {isSelf ? " · You" : ""}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-slate-600">
                        <span className="block">{user.email}</span>
                        <span className="text-xs">{user.phone ?? "No phone"}</span>
                      </TableCell>
                      <TableCell className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            user.status === UserStatuses.ACTIVE
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-slate-600">
                        {user.emailVerified ? "Yes" : "No"}
                      </TableCell>
                      <TableCell className="px-4 py-3">
                        <SelectField
                          value={role}
                          options={Object.values(UserRoles).map((option) => ({
                            value: option,
                            label: option.replaceAll("_", " "),
                          }))}
                          placeholder="Select role"
                          onValueChange={(value) =>
                            setRoleDrafts((current) => ({
                              ...current,
                              [user.id]: value as Role,
                            }))
                          }
                          disabled={isSelf}
                          aria-label={`Role for ${fullName(user)}`}
                          triggerClassName="h-9 w-44 px-2 text-xs"
                        />
                      </TableCell>
                      <TableCell className="px-4 py-3 text-right">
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
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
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
    </section>
  );
}
