"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  image: "",
  password: "",
  plan: "free",
  role: "user",
  status: "active",
  credits: "0",
  clinicId: "",
};

type Values = typeof EMPTY;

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
      <h2 className="font-semibold text-slate-800 dark:text-slate-100">{title}</h2>
      <p className="mt-1 text-xs text-neutral-500">{description}</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">{children}</div>
  </section>
);

const UserForm = ({ userId }: { userId?: string }) => {
  const isEdit = Boolean(userId);
  const router = useRouter();
  const pathname = usePathname();
  const listPath = pathname.replace(/\/(new|[^/]+\/edit)\/?$/, "");

  const [values, setValues] = useState<Values>(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(`/api/admin/users/${userId}`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Failed to load user");
        const u = data.user;
        if (!cancelled) {
          setValues({
            name: u.name ?? "",
            email: u.email ?? "",
            phone: u.phone ?? "",
            image: u.image ?? "",
            password: "",
            plan: u.plan ?? "free",
            role: u.role ?? "user",
            status: u.status ?? "active",
            credits: String(u.credits ?? 0),
            clinicId: u.clinicId ? String(u.clinicId) : "",
          });
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : "Failed to load user");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const bind = (key: keyof Values) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value })),
    className: inputClass,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(
        isEdit ? `/api/admin/users/${userId}` : "/api/admin/users/create",
        {
          method: isEdit ? "PUT" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        },
      );
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Failed to save user");

      toast.success(isEdit ? "User updated" : "User created");
      router.push(listPath);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save user");
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <Link
        href={listPath}
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-blue-600"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to users
      </Link>

      {loading ? (
        <div className="flex justify-center py-20" role="status">
          <Loader2 className="size-6 animate-spin text-blue-500" />
          <span className="sr-only">Loading user</span>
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
          <Section title="Profile" description="Basic contact details.">
            <Field label="Full name">
              <input {...bind("name")} required minLength={2} autoComplete="off" />
            </Field>
            <Field label="Email">
              <input {...bind("email")} type="email" required autoComplete="off" />
            </Field>
            <Field label="Phone">
              <input {...bind("phone")} type="tel" placeholder="+91 98765 43210" />
            </Field>
            <Field label="Image URL" hint="Optional">
              <input {...bind("image")} placeholder="https://…" />
            </Field>
          </Section>

          <Section
            title="Security"
            description={isEdit ? "Set a new password only if needed." : "Initial sign-in password."}
          >
            <Field
              label={isEdit ? "New password" : "Password"}
              hint={isEdit ? "Leave blank to keep the current one" : "At least 8 characters"}
            >
              <span className="relative block">
                <input
                  {...bind("password")}
                  type={showPassword ? "text" : "password"}
                  required={!isEdit}
                  minLength={8}
                  autoComplete="new-password"
                  className={cn(inputClass, "pr-10")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </span>
            </Field>
          </Section>

          <Section title="Account" description="Access, plan and billing.">
            <Field label="Role">
              <select {...bind("role")}>
                <option value="user">User</option>
                <option value="clinic_staff">Clinic Staff</option>
                <option value="admin">Admin</option>
              </select>
            </Field>
            <Field label="Status">
              <select {...bind("status")}>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </Field>
            <Field label="Plan">
              <select {...bind("plan")}>
                <option value="free">Free</option>
                <option value="plus">Plus</option>
                <option value="clinic">Clinic</option>
              </select>
            </Field>
            <Field label="Credits">
              <input {...bind("credits")} type="number" min={0} step={1} required />
            </Field>
            <Field label="Clinic ID" hint="Leave blank if not linked to a clinic">
              <input {...bind("clinicId")} type="number" min={1} step={1} />
            </Field>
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
              {isEdit ? "Save changes" : "Create user"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserForm;
