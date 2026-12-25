"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const INTERVALS: { value: string; label: string }[] = [
  { value: "month", label: "Per month" },
  { value: "year", label: "Per year" },
  { value: "forever", label: "Forever" },
  { value: "custom", label: "Custom (contact us)" },
];

const CURRENCIES: { value: string; label: string }[] = [
  { value: "INR", label: "INR (₹)" },
  { value: "USD", label: "USD ($)" },
];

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
};

type Values = {
  name: string;
  slug: string;
  description: string;
  price: string; // major currency unit (e.g. ₹599), stored as paise
  currency: string;
  interval: string;
  features: string; // newline separated
  cta: string;
  href: string;
  isActive: string;
  isFeatured: string;
  sortOrder: string;
};

const EMPTY: Values = {
  name: "",
  slug: "",
  description: "",
  price: "0",
  currency: "INR",
  interval: "month",
  features: "",
  cta: "Choose plan",
  href: "/sign-in",
  isActive: "true",
  isFeatured: "false",
  sortOrder: "0",
};

const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900";

const Field = ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <label className="block space-y-1.5">
    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
    </span>
    {children}
    {hint && <span className="block text-xs text-neutral-500">{hint}</span>}
  </label>
);

const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <section className="grid gap-4 border-b border-neutral-200 p-5 last:border-0 dark:border-neutral-800 md:grid-cols-[220px_1fr] md:p-6">
    <div>
      <h2 className="font-semibold text-slate-800 dark:text-slate-100">
        {title}
      </h2>
      <p className="mt-1 text-xs text-neutral-500">{description}</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">{children}</div>
  </section>
);

export default function PlanForm({ planId }: { planId?: string }) {
  const isEdit = Boolean(planId);
  const router = useRouter();
  const pathname = usePathname();
  const listPath = "/admin/plans";

  const [values, setValues] = useState<Values>(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!planId) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(`/api/admin/plans/${planId}`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Failed to load plan");
        const p = data.plan as DbPlan;
        if (!cancelled) {
          setValues({
            name: p.name ?? "",
            slug: p.slug ?? "",
            description: p.description ?? "",
            price: String((p.price ?? 0) / 100),
            currency: p.currency ?? "INR",
            interval: p.interval ?? "month",
            features: Array.isArray(p.features) ? p.features.join("\n") : "",
            cta: p.cta ?? "Choose plan",
            href: p.href ?? "/sign-in",
            isActive: String(p.isActive ?? true),
            isFeatured: String(p.isFeatured ?? false),
            sortOrder: String(p.sortOrder ?? 0),
          });
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : "Failed to load plan");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [planId]);

  const bind = (key: keyof Values) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value })),
    className: inputClass,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const pricePaise = Math.round(Number(values.price || 0) * 100);
      const features = values.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

      const body = {
        name: values.name,
        slug: values.slug,
        description: values.description,
        price: pricePaise,
        currency: values.currency,
        interval: values.interval,
        features,
        cta: values.cta,
        href: values.href,
        isActive: values.isActive === "true",
        isFeatured: values.isFeatured === "true",
        sortOrder: Number(values.sortOrder || 0),
      };

      const res = await fetch(
        isEdit ? `/api/admin/plans/${planId}` : "/api/admin/plans",
        {
          method: isEdit ? "PUT" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Failed to save plan");

      toast.success(isEdit ? "Plan updated" : "Plan created");
      router.push(listPath);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save plan");
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <Link
        href={listPath}
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-blue-600"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to plans
      </Link>
      {loading ? (
        <div className="flex justify-center py-20" role="status">
          <Loader2 className="size-6 animate-spin text-blue-500" />
          <span className="sr-only">Loading plan</span>
        </div>
      ) : loadError ? (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
          {loadError}
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60"
        >

          <Section
            title="Details"
            description="What patients see on the pricing page."
          >
            <Field label="Plan name">
              <input {...bind("name")} required minLength={2} autoComplete="off" />
            </Field>
            <Field label="Slug" hint="URL-friendly identifier, e.g. plus">
              <input {...bind("slug")} required autoComplete="off" />
            </Field>
            <Field label="Description" hint="Short one-liner shown under the plan name">
              <textarea
                {...bind("description")}
                rows={3}
                autoComplete="off"
              />
            </Field>
            <Field label="Button text" hint="Text on the pricing call-to-action button">
              <input {...bind("cta")} autoComplete="off" />
            </Field>
            <Field label="Button URL" hint="Link opened when the button is clicked">
              <input {...bind("href")} placeholder="/sign-in" autoComplete="off" />
            </Field>
          </Section>

          <Section title="Pricing" description="Amount and billing period.">
            <Field label="Price (₹)" hint="Stored as paise in the database">
              <input
                {...bind("price")}
                type="number"
                min={0}
                step={0.01}
                required
              />
            </Field>
            <Field label="Currency">
              <select {...bind("currency")}>
                {CURRENCIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Billing interval">
              <select {...bind("interval")}>
                {INTERVALS.map((i) => (
                  <option key={i.value} value={i.value}>
                    {i.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Sort order" hint="Lower numbers appear first on the pricing page">
              <input {...bind("sortOrder")} type="number" min={0} step={1} />
            </Field>
          </Section>

          <Section title="Features" description="One feature per line.">
            <Field label="Feature list">
              <textarea
                {...bind("features")}
                rows={6}
                placeholder="Unlimited AI consultations
Downloadable reports"
                autoComplete="off"
              />
            </Field>
          </Section>

          <Section title="Visibility" description="Control where and whether the plan shows up.">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-blue-500">
                <input
                  {...bind("isActive")}
                  type="checkbox"
                  className="shrink-0"
                />
                <span>Active — shown on the pricing page</span>
              </label>
              <label className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-blue-500">
                <input
                  {...bind("isFeatured")}
                  type="checkbox"
                  className="shrink-0"
                />
                <span>Featured — highlighted as most popular</span>
              </label>
            </div>
          </Section>

          <div className="flex justify-end gap-2 border-t border-neutral-200 bg-neutral-50/70 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900/60">
            <Link
              href={listPath}
              className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving && <Loader2 className="size-4 animate-spin" aria-hidden />}
              {isEdit ? "Save changes" : "Create plan"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
