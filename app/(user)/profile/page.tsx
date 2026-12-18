"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  CreditCard,
  ShieldCheck,
  Settings,
  Clock,
  Stethoscope,
  Pencil,
  ChevronRight,
  CalendarDays,
  Activity,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface User {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  credits?: number;
}

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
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
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const initials = (user?.name || "User")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const quickLinks = [
    {
      title: "Account Settings",
      description: "Manage your account preferences",
      icon: Settings,
      href: "/dashboard/settings",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Consultation History",
      description: "Access your previous consultations",
      icon: Clock,
      href: "/dashboard",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Privacy & Security",
      description: "Manage your personal information",
      icon: ShieldCheck,
      href: "/privacy",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-blue-600" size={36} />
          <p className="mt-4 text-sm text-slate-500">Loading your profile...</p>
        </div>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <AlertCircle className="mx-auto text-red-500" size={36} />
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Unable to load profile
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {error || "User information could not be found."}
          </p>
          <button
            onClick={fetchProfile}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100"
            >
              <ArrowLeft size={19} />
            </Link>

            <div>
              <h1 className="text-xl font-bold text-slate-900">My Profile</h1>
              <p className="text-xs text-slate-500">
                Your personal account overview
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Stethoscope size={21} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Profile Hero */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="h-36 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 sm:h-48" />

          <div className="px-6 pb-7 sm:px-9">
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-5">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm">
                  {initials}
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {user.name || "MedAssist User"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    <ShieldCheck size={14} />
                    Registered User
                  </div>
                </div>
              </div>

              <Link
                href="/dashboard/settings"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Profile
              </Link>
            </div>
          </div>
        </section>

        {/* Account Stats */}
        <section className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Available Credits</p>
                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  {user.credits ?? 0}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CreditCard size={23} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Credits available in your account
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Account Status</p>
                <h3 className="mt-2 text-xl font-bold text-emerald-600">
                  Active
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Activity size={23} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Your account is accessible
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">User ID</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {user.id ?? "—"}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <UserRound size={23} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Your account identification number
            </p>
          </div>
        </section>

        {/* Profile Information */}
        <section className="mt-7 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your registered account details
                </p>
              </div>
              <UserRound className="text-blue-600" size={23} />
            </div>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <UserRound size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Full Name</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {user.name || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Mail size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email Address</p>
                  <p className="mt-1 break-all font-semibold text-slate-800">
                    {user.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone Number</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {user.phone || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/dashboard/settings"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Manage personal information
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Quick Links */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">
              Account Management
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Manage your MedAssist account
            </p>

            <div className="mt-6 space-y-3">
              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-slate-50"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <ChevronRight
                      size={17}
                      className="shrink-0 text-slate-400"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Security Notice */}
        <section className="mt-7 flex items-start gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-blue-900">
              Your privacy matters
            </h3>
            <p className="mt-1 text-sm leading-6 text-blue-800">
              Keep your account credentials secure. Review our privacy policy to
              understand how your personal and consultation information is
              handled.
            </p>
            <Link
              href="/privacy"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
            >
              Read Privacy Policy
              <ChevronRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
