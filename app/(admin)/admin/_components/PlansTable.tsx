"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import PageHeader from "./PageHeader";

type DbPlan = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  cta: string;
  href: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string | null;
  updatedAt: string | null;
};

type Row = DbPlan & {
  priceLabel: string;
  periodLabel: string;
};

const INTERVALS: { value: string; label: string }[] = [
  { value: "month", label: "Per month" },
  { value: "year", label: "Per year" },
  { value: "forever", label: "Forever" },
  { value: "custom", label: "Custom" },
];

const periodLabel = (interval: string) =>
  INTERVALS.find((i) => i.value === interval)?.label || interval;

const priceLabel = (p: DbPlan) => {
  if (p.price === 0 && p.interval === "custom") return "Custom";
  if (p.price === 0) return "Free";
  return `₹${(p.price / 100).toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

const mapPlan = (p: DbPlan): Row => ({
  ...p,
  priceLabel: priceLabel(p),
  periodLabel: periodLabel(p.interval),
});

const PAGE_SIZE = 10;

const iconButton =
  "inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-800";

export default function PlansTable() {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState<{
    id: number;
    field: string;
  } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let cancelled = false;

    const loadPlans = async () => {
      try {
        const res = await fetch("/api/admin/plans", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to load plans");
        const data = await res.json();
        const dbPlans: DbPlan[] = data?.plans ?? [];
        if (!cancelled) setRows(dbPlans.map(mapPlan));
      } catch (err) {
        console.error("Error loading plans:", err);
        if (!cancelled) {
          setRows([]);
          setLoadFailed(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPlans();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const handleToggle = async (plan: Row, field: "isActive" | "isFeatured") => {
    const nextValue = !plan[field];
    const current = rows.find((r) => r.id === plan.id);
    if (!current) return;

    setRows((prev) =>
      prev.map((r) => (r.id === plan.id ? { ...r, [field]: nextValue } : r)),
    );
    setToggling({ id: plan.id, field });

    try {
      const res = await fetch(`/api/admin/plans/${plan.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: nextValue }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Failed to update plan");
      toast.success("Plan updated");
    } catch (err) {
      setRows((prev) =>
        prev.map((r) => (r.id === plan.id ? { ...r, [field]: !nextValue } : r)),
      );
      toast.error(err instanceof Error ? err.message : "Failed to update plan");
    } finally {
      setToggling(null);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q),
    );
  }, [query, rows]);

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
      const res = await fetch(`/api/admin/plans/${toDelete.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Failed to delete plan");
      setRows((prev) => prev.filter((r) => r.id !== toDelete.id));
      toast.success("Plan deleted");
      setToDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete plan");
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
    { label: "Total plans", value: rows.length },
    { label: "Active", value: rows.filter((r) => r.isActive).length },
    { label: "Featured", value: rows.filter((r) => r.isFeatured).length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pricing plans"
        description="Add and edit the plans shown on the public pricing page."
        action={
          <a
            href="/admin/plans/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <Plus className="size-4" aria-hidden /> Add plan
          </a>
        }
      />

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
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative block sm:w-72">
            <span className="sr-only">Search plans</span>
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
              placeholder="Search name or slug"
              className="w-full rounded-lg border border-neutral-300 bg-white/60 py-2 pl-9 pr-3 text-sm outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
            />
          </label>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50/70 text-xs uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Plan
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Slug
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Period
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Features
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Active
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Featured
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Order
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {visible.map((p) => (
                <tr
                  key={p.id}
                  className="transition-colors hover:bg-blue-500/5"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-700 dark:text-slate-200">
                        {p.name}
                      </p>
                      {p.description && (
                        <p className="text-xs text-neutral-500">
                          {p.description}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                    {p.slug}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 dark:text-neutral-400">
                    {p.priceLabel}
                  </td>
                  <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                    {p.periodLabel}
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                    {p.features.length ? p.features.length : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggle(p, "isActive")}
                      disabled={toggling?.id === p.id}
                      aria-pressed={p.isActive}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        p.isActive
                          ? "border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-400"
                          : "border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",
                        toggling?.id === p.id && toggling.field === "isActive"
                          ? "opacity-70 cursor-not-allowed"
                          : "",
                      )}
                    >
                      {p.isActive ? "Yes" : "No"}
                    </button>
                    {toggling?.id === p.id && toggling.field === "isActive" && (
                      <span className="text-xs text-neutral-500 ml-2">
                        Saving…
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggle(p, "isFeatured")}
                      disabled={toggling?.id === p.id}
                      aria-pressed={p.isFeatured}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        p.isFeatured
                          ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          : "border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",
                        toggling?.id === p.id && toggling.field === "isFeatured"
                          ? "opacity-70 cursor-not-allowed"
                          : "",
                      )}
                    >
                      {p.isFeatured ? "Yes" : "No"}
                    </button>
                    {toggling?.id === p.id &&
                      toggling.field === "isFeatured" && (
                        <span className="text-xs text-neutral-500 ml-2">
                          Saving…
                        </span>
                      )}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 dark:text-neutral-400">
                    {p.sortOrder}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <a
                        href={`/admin/plans/${p.id}/edit`}
                        aria-label={`Edit ${p.name}`}
                        title="Edit"
                        className={cn(
                          iconButton,
                          "hover:bg-blue-500/10 hover:text-blue-600",
                        )}
                      >
                        <Pencil className="size-4" aria-hidden />
                      </a>
                      <button
                        type="button"
                        onClick={() => setToDelete(p)}
                        aria-label={`Delete ${p.name}`}
                        title="Delete"
                        className={cn(
                          iconButton,
                          "hover:bg-red-500/10 hover:text-red-600",
                        )}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && !loading && !loadFailed && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-12 text-center text-sm text-neutral-500"
                  >
                    No plans match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {loading && (
          <div className="space-y-3 p-4" role="status">
            <span className="sr-only">Loading plans…</span>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-10 animate-pulse rounded-lg bg-neutral-200/70 dark:bg-neutral-800/70"
              />
            ))}
          </div>
        )}
        {loadFailed && (
          <div
            role="alert"
            className="px-4 py-12 text-center text-sm text-neutral-500"
          >
            Couldn&apos;t load plans.{" "}
            <button
              type="button"
              onClick={retry}
              className="font-medium text-blue-600 underline"
            >
              Try again
            </button>
          </div>
        )}
        {filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-neutral-200 px-4 py-3 text-xs text-neutral-500 dark:border-neutral-800">
            <span>
              {(currentPage - 1) * PAGE_SIZE + 1}–{" "}
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length}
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
        aria-labelledby="delete-plan-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 text-slate-800 shadow-xl backdrop:bg-black/50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-100"
      >
        <h2 id="delete-plan-title" className="font-semibold">
          Delete plan?
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          "{toDelete?.name}" will be removed from the pricing page. This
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
            {deleting && (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            )}
            Delete
          </button>
        </div>
      </dialog>
    </div>
  );
}
