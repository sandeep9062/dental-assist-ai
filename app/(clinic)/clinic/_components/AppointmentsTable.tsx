"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  appointments,
  type AppointmentStatus,
} from "../_data/mock";
import { StatusBadge, UrgencyBadge } from "./Badges";

const FILTERS: { label: string; value: "all" | AppointmentStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

const AppointmentsTable = () => {
  const [filter, setFilter] = useState<"all" | AppointmentStatus>("all");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments.filter(
      (a) =>
        (filter === "all" || a.status === filter) &&
        (!q ||
          a.patient.toLowerCase().includes(q) ||
          a.dentist.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter by status" className="flex flex-wrap gap-2">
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
          <span className="sr-only">Search appointments</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patient or dentist"
            className="w-full rounded-lg border border-neutral-300 bg-white/60 py-2 pl-9 pr-3 text-sm outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
          />
        </label>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50/70 text-xs uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Patient</th>
                <th scope="col" className="px-4 py-3 font-medium">When</th>
                <th scope="col" className="px-4 py-3 font-medium">Dentist</th>
                <th scope="col" className="px-4 py-3 font-medium">Visit</th>
                <th scope="col" className="px-4 py-3 font-medium">Urgency</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {rows.map((a) => (
                <tr
                  key={a.id}
                  className="transition-colors hover:bg-blue-500/5"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">
                      {a.patient}
                    </p>
                    <p className="line-clamp-1 max-w-56 text-xs text-neutral-500">
                      {a.complaint}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{a.when}</td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{a.dentist}</td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">{a.type}</td>
                  <td className="px-4 py-3"><UrgencyBadge value={a.urgency} /></td>
                  <td className="px-4 py-3"><StatusBadge value={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {rows.length === 0 && (
          <p className="px-4 py-12 text-center text-sm text-neutral-500">
            No appointments match your filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default AppointmentsTable;
