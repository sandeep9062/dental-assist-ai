"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Plan, type UserStatus } from "../_data/mock";
import Pill from "./Pill";

const FILTERS: { label: string; value: "all" | Plan }[] = [
  { label: "All", value: "all" },
  { label: "Free", value: "Free" },
  { label: "Plus", value: "Plus" },
  { label: "Clinic", value: "Clinic" },
];

// Shape returned by GET /api/admin/users
type DbUser = {
  id: number;
  name: string;
  email: string;
  credits: number | null;
};

type Row = {
  id: number;
  name: string;
  email: string;
  plan: Plan;
  consultations: number;
  joined: string;
  status: UserStatus;
};

// The `users` table only stores id, name, email, phone and credits. It has no
// plan/status/joined columns, so those are derived or defaulted below.
const mapUser = (u: DbUser): Row => ({
  id: u.id,
  name: u.name,
  email: u.email,
  // Derived from the real credit balance (there is no plan column in the DB).
  plan: (u.credits ?? 0) > 0 ? "Plus" : "Free",
  consultations: u.credits ?? 0,
  joined: "—",
  status: "active",
});

const UsersTable = () => {
  const [filter, setFilter] = useState<"all" | Plan>("all");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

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
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (u) =>
        (filter === "all" || u.plan === filter) &&
        (!q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)),
    );
  }, [filter, query, rows]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter by plan" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                filter === f.value
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className="relative block sm:w-64">
          <span className="sr-only">Search users</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email"
            className="w-full rounded-lg border border-neutral-300 bg-white/60 py-2 pl-9 pr-3 text-sm outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50/70 text-xs uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">User</th>
                <th scope="col" className="px-4 py-3 font-medium">Plan</th>
                <th scope="col" className="px-4 py-3 font-medium">Consultations</th>
                <th scope="col" className="px-4 py-3 font-medium">Joined</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {filtered.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-blue-500/5">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{u.name}</p>
                    <p className="text-xs text-neutral-500">{u.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Pill tone={u.plan === "Free" ? "neutral" : "blue"}>{u.plan}</Pill>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 dark:text-neutral-400">
                    {u.consultations}
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{u.joined}</td>
                  <td className="px-4 py-3">
                    <Pill tone={u.status === "active" ? "green" : "red"}>
                      {u.status === "active" ? "Active" : "Suspended"}
                    </Pill>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-neutral-500">
                    No users match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && loading && (
          <p className="px-4 py-12 text-center text-sm text-neutral-500">
            Loading users…
          </p>
        )}
      </div>
    </div>
  );
};

export default UsersTable;
