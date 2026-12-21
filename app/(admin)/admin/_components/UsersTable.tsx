"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pencil,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { type Plan, type UserStatus } from "../_data/mock";
import Pill from "./Pill";

const FILTERS: { label: string; value: "all" | Plan }[] = [
  { label: "All", value: "all" },
  { label: "Free", value: "Free" },
  { label: "Plus", value: "Plus" },
  { label: "Clinic", value: "Clinic" },
];

// Shape returned by GET /api/admin/users (password excluded)
type DbUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  credits: number;
  plan: string;
  role: string;
  status: string;
  clinicId: number | null;
  createdAt: Date | string | null;
  updatedAt: Date | string | null;
};

type Row = {
  id: number;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  credits: number;
  plan: Plan;
  role: Role;
  status: UserStatus;
  clinicId: number | null;
  joined: string;
};

type Role = "user" | "clinic_staff" | "admin";

const ROLES: { value: Role; label: string }[] = [
  { value: "user", label: "User" },
  { value: "clinic_staff", label: "Clinic Staff" },
  { value: "admin", label: "Admin" },
];

const planToPlan = (p: string): Plan => {
  switch (p) {
    case "free":
      return "Free";
    case "plus":
      return "Plus";
    case "clinic":
      return "Clinic";
    default:
      return "Free";
  }
};

const statusToUserStatus = (s: string): UserStatus =>
  s === "suspended" ? "suspended" : "active";

const formatJoined = (value: Date | string | null) => {
  if (!value) return "—";
  const d = new Date(value);
  return isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const mapUser = (u: DbUser): Row => ({
  id: u.id,
  name: u.name,
  email: u.email,
  phone: u.phone,
  image: u.image,
  credits: u.credits,
  plan: planToPlan(u.plan),
  role: u.role as Role,
  status: statusToUserStatus(u.status),
  clinicId: u.clinicId,
  joined: formatJoined(u.createdAt),
});

const PAGE_SIZE = 10;

const iconButton =
  "inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-800";

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const UsersTable = () => {
  const pathname = usePathname();
  const [filter, setFilter] = useState<"all" | Plan>("all");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let cancelled = false;

    const loadUsers = async () => {
      try {
        const res = await fetch("/api/admin/users", {
          method: "GET",
          credentials: "include", // send the JWT auth cookie
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load users");
        }

        const data = await res.json();
        const dbUsers: DbUser[] = data?.users ?? [];

        if (!cancelled) {
          setRows(dbUsers.map(mapUser));
        }
      } catch (err) {
        console.error("Error loading users:", err);
        if (!cancelled) {
          setRows([]);
          setLoadFailed(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadUsers();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const handleRoleChange = async (userId: number, nextRole: Role) => {
    const current = rows.find((r) => r.id === userId);
    if (!current || current.role === nextRole) return;

    // Optimistic update
    setRows((prev) =>
      prev.map((r) => (r.id === userId ? { ...r, role: nextRole } : r)),
    );
    setSavingId(userId);

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, role: nextRole }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(result.error || "Failed to update role");
      }
      toast.success("Role updated");
    } catch (err) {
      // Revert on error
      setRows((prev) =>
        prev.map((r) => (r.id === userId ? { ...r, role: current.role } : r)),
      );
      toast.error(err instanceof Error ? err.message : "Failed to update role");
    } finally {
      setSavingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (u) =>
        (filter === "all" || u.plan === filter) &&
        (!q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.phone.toLowerCase().includes(q)),
    );
  }, [filter, query, rows]);

  const retry = () => {
    setLoadFailed(false);
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  useEffect(() => {
    if (toDelete) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [toDelete]);

  const handleDelete = useCallback(async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/users/${toDelete.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Failed to delete user");
      setRows((prev) => prev.filter((r) => r.id !== toDelete.id));
      toast.success("User deleted");
      setToDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete user");
    } finally {
      setDeleting(false);
    }
  }, [toDelete]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const stats = [
    { label: "Total users", value: rows.length },
    { label: "Active", value: rows.filter((r) => r.status === "active").length },
    { label: "Paid plans", value: rows.filter((r) => r.plan !== "Free").length },
    { label: "Suspended", value: rows.filter((r) => r.status === "suspended").length },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-neutral-200 bg-white/60 p-4 dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <p className="text-xs text-neutral-500">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-800 dark:text-slate-100">
              {loading || loadFailed ? "—" : s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter by plan" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => {
                setFilter(f.value);
                setPage(1);
              }}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                filter === f.value
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900",
              )}
            >
              {f.label}
              <span className="ml-1.5 tabular-nums opacity-60">
                {f.value === "all"
                  ? rows.length
                  : rows.filter((r) => r.plan === f.value).length}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="relative block sm:w-72">
          <span className="sr-only">Search users</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, email or phone"
            className="w-full rounded-lg border border-neutral-300 bg-white/60 py-2 pl-9 pr-3 text-sm outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
          />
        </label>
        <Link
          href={`${pathname}/new`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <UserPlus className="size-4" aria-hidden />
          Add user
        </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50/70 text-xs uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">User</th>
                <th scope="col" className="px-4 py-3 font-medium">Phone</th>
                <th scope="col" className="px-4 py-3 font-medium">Role</th>
                <th scope="col" className="px-4 py-3 font-medium">Plan</th>
                <th scope="col" className="px-4 py-3 font-medium">Credits</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Clinic</th>
                <th scope="col" className="px-4 py-3 font-medium">Joined</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {visible.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-blue-500/5">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {u.image ? (
                        <img
                          src={u.image}
                          alt={u.name}
                          className="size-9 shrink-0 rounded-full object-cover border border-neutral-200 dark:border-neutral-800"
                        />
                      ) : (
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {initials(u.name)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-200">
                          {u.name}
                        </p>
                        <p className="text-xs text-neutral-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                    {u.phone || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      onChange={(e) =>
                        handleRoleChange(u.id, e.target.value as Role)
                      }
                      disabled={savingId === u.id}
                      className={cn(
                        "rounded-lg border border-neutral-300 bg-white py-1.5 pl-2 pr-8 text-sm outline-none focus-visible:border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-900",
                        savingId === u.id && "opacity-70 cursor-not-allowed",
                      )}
                    >
                      {ROLES.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                    {savingId === u.id && (
                      <span className="text-xs text-neutral-500">Saving…</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <Pill tone={u.plan === "Free" ? "neutral" : "blue"}>
                      {u.plan}
                    </Pill>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 dark:text-neutral-400">
                    {u.credits}
                  </td>
                  <td className="px-4 py-3">
                    <Pill tone={u.status === "active" ? "green" : "red"}>
                      {u.status === "active" ? "Active" : "Suspended"}
                    </Pill>
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                    {u.clinicId ? `Clinic #${u.clinicId}` : "—"}
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                    {u.joined}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`${pathname}/${u.id}/edit`}
                        aria-label={`Edit ${u.name}`}
                        title="Edit"
                        className={cn(iconButton, "hover:bg-blue-500/10 hover:text-blue-600")}
                      >
                        <Pencil className="size-4" aria-hidden />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setToDelete(u)}
                        aria-label={`Delete ${u.name}`}
                        title="Delete"
                        className={cn(iconButton, "hover:bg-red-500/10 hover:text-red-600")}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && !loading && !loadFailed && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-sm text-neutral-500">
                    No users match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {loading && (
          <div className="space-y-3 p-4" role="status">
            <span className="sr-only">Loading users…</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-neutral-200/70 dark:bg-neutral-800/70" />
            ))}
          </div>
        )}
        {loadFailed && (
          <div role="alert" className="px-4 py-12 text-center text-sm text-neutral-500">
            Couldn&apos;t load users.{" "}
            <button type="button" onClick={retry} className="font-medium text-blue-600 underline">
              Try again
            </button>
          </div>
        )}
        {filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-neutral-200 px-4 py-3 text-xs text-neutral-500 dark:border-neutral-800">
            <span>
              {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
                className={cn(iconButton, "disabled:opacity-40")}
              >
                <ChevronLeft className="size-4" />
              </button>
              <span className="tabular-nums">
                {currentPage} / {pageCount}
              </span>
              <button
                type="button"
                aria-label="Next page"
                disabled={currentPage === pageCount}
                onClick={() => setPage(currentPage + 1)}
                className={cn(iconButton, "disabled:opacity-40")}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setToDelete(null)}
        onCancel={(e) => deleting && e.preventDefault()}
        aria-labelledby="delete-user-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 text-slate-800 shadow-xl backdrop:bg-black/50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-100"
      >
        <h2 id="delete-user-title" className="font-semibold">
          Delete user?
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          {toDelete?.name} ({toDelete?.email}) will be permanently removed. This
          can&apos;t be undone.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            disabled={deleting}
            onClick={() => setToDelete(null)}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {deleting && <Loader2 className="size-4 animate-spin" aria-hidden />}
            Delete
          </button>
        </div>
      </dialog>
    </div>
  );
};

export default UsersTable;
