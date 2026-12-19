"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  CreditCard,
  ChevronRight,
  Clock,
  Mail,
  Pencil,
  Phone,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppHeader from "@/app/(routes)/dashboard/_components/AppHeader";

interface User {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  credits?: number;
}

const QUICK_LINKS = [
  {
    title: "Account settings",
    description: "Manage your account preferences",
    icon: Settings,
    href: "/dashboard/settings",
  },
  {
    title: "Consultation history",
    description: "Revisit your previous consultations",
    icon: Clock,
    href: "/history",
  },
  {
    title: "Privacy and security",
    description: "See how your information is protected",
    icon: ShieldCheck,
    href: "/security",
  },
];

// Shared card style, same as the rest of the app
const card =
  "rounded-2xl border border-neutral-200 bg-white/60 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60";

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/users/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load your profile.");
      }

      const data = await response.json();
      setUser(data.user ?? data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading your profile.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const initials = (user?.name || "User")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const details = [
    { label: "Full name", value: user?.name, icon: UserRound },
    { label: "Email address", value: user?.email, icon: Mail },
    { label: "Phone number", value: user?.phone, icon: Phone },
  ];

  const stats = [
    {
      label: "Available credits",
      value: user?.credits ?? 0,
      hint: "Credits in your account",
      icon: CreditCard,
    },
    {
      label: "Account status",
      value: "Active",
      hint: "Your account is accessible",
      icon: Activity,
    },
    {
      label: "User ID",
      value: user?.id ?? "—",
      hint: "Your account number",
      icon: UserRound,
    },
  ];

  return (
    <div className="relative min-h-screen">
      <AppHeader />

      {/* Soft glow behind the top of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-16 -z-10 h-56 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 md:px-6 md:py-12">
        {/* Loading skeleton */}
        {loading && (
          <div
            className="space-y-6"
            aria-busy="true"
            aria-label="Loading your profile"
          >
            <div className={`${card} h-48 animate-pulse`} />
            <div className="grid gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${card} h-32 animate-pulse`} />
              ))}
            </div>
            <div className={`${card} h-64 animate-pulse`} />
          </div>
        )}

        {/* Error */}
        {!loading && (error || !user) && (
          <div
            role="alert"
            className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-900/50 dark:bg-red-950/30"
          >
            <AlertCircle className="size-8 text-red-500" aria-hidden />
            <h1 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              Unable to load profile
            </h1>
            <p className="text-sm text-red-700 dark:text-red-300">
              {error || "User information could not be found."}
            </p>
            <Button
              variant="outline"
              onClick={fetchProfile}
              className="mt-2 gap-2"
            >
              <RefreshCw className="size-4" aria-hidden />
              Try again
            </Button>
          </div>
        )}

        {/* Profile */}
        {!loading && !error && user && (
          <>
            {/* Hero */}
            <section className={`${card} relative overflow-hidden`}>
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
              />
              <div
                aria-hidden
                className="h-28 bg-gradient-to-r from-blue-500/20 via-blue-500/10 to-transparent sm:h-36"
              />

              <div className="px-6 pb-6 sm:px-8">
                <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-end gap-4">
                    <div
                      aria-hidden
                      className="flex size-24 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 text-3xl font-bold text-white shadow-md ring-4 ring-white dark:ring-neutral-950"
                    >
                      {initials}
                    </div>

                    <div className="pb-1">
                      <h1 className="text-xl font-bold tracking-tight text-slate-700 sm:text-2xl dark:text-slate-200">
                        {user.name || "PearlDesk user"}
                      </h1>
                      <p className="mt-0.5 break-all text-sm text-neutral-600 dark:text-neutral-400">
                        {user.email}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                        <ShieldCheck className="size-3.5" aria-hidden />
                        Registered user
                      </p>
                    </div>
                  </div>

                  <Button asChild className="gap-2">
                    <Link href="/dashboard/settings">
                      <Pencil className="size-4" aria-hidden />
                      Edit profile
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* Stats */}
            <ul className="grid gap-4 sm:grid-cols-3">
              {stats.map(({ label, value, hint, icon: Icon }) => (
                <li key={label} className={`${card} p-5`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {label}
                      </p>
                      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-700 dark:text-slate-100">
                        {value}
                      </p>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <Icon className="size-5" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-neutral-500">{hint}</p>
                </li>
              ))}
            </ul>

            {/* Details + links */}
            <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
              <section
                aria-labelledby="personal-title"
                className={`${card} p-6 sm:p-8`}
              >
                <h2
                  id="personal-title"
                  className="text-lg font-semibold text-slate-700 dark:text-slate-200"
                >
                  Personal information
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Your registered account details
                </p>

                <dl className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
                  {details.map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-4 py-4 first:pt-0"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-xs text-neutral-500">{label}</dt>
                        <dd className="mt-0.5 break-all text-sm font-medium text-slate-700 dark:text-slate-200">
                          {value || (
                            <span className="font-normal text-neutral-400">
                              Not provided
                            </span>
                          )}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <Link
                  href="/dashboard/settings"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Manage personal information
                  <ChevronRight className="size-4" aria-hidden />
                </Link>
              </section>

              <section
                aria-labelledby="manage-title"
                className={`${card} p-6 sm:p-8`}
              >
                <h2
                  id="manage-title"
                  className="text-lg font-semibold text-slate-700 dark:text-slate-200"
                >
                  Account management
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Quick links for your account
                </p>

                <ul className="mt-6 space-y-3">
                  {QUICK_LINKS.map(
                    ({ title, description, icon: Icon, href }) => (
                      <li key={title}>
                        <Link
                          href={href}
                          className="group flex items-center gap-3 rounded-xl border border-neutral-200 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-800"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                            <Icon className="size-5" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                              {title}
                            </span>
                            <span className="mt-0.5 block text-xs text-neutral-500">
                              {description}
                            </span>
                          </span>
                          <ChevronRight
                            className="size-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </section>
            </div>

            {/* Privacy notice */}
            <section
              aria-label="Privacy notice"
              className="relative flex items-start gap-4 overflow-hidden rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5 sm:p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                <ShieldCheck className="size-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-semibold text-slate-700 dark:text-slate-200">
                  Your privacy matters
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Keep your account credentials secure. Read how your personal
                  and consultation information is handled.
                </p>
                <Link
                  href="/security"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Security and privacy
                  <ChevronRight className="size-4" aria-hidden />
                </Link>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
