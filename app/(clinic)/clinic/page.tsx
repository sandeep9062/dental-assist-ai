import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Clock,
  Percent,
} from "lucide-react";
import PageHeader from "./_components/PageHeader";
import { OutcomeBadge, StatusBadge, UrgencyBadge } from "./_components/Badges";
import { appointments, conversations } from "./_data/mock";

export const metadata = { title: "Clinic overview" };

const OverviewPage = () => {
  const today = appointments.filter((a) => a.when.startsWith("Today"));
  const pending = appointments.filter((a) => a.status === "pending").length;
  const urgent = conversations.filter((c) => c.urgency === "emergency");
  const booked = conversations.filter((c) => c.outcome === "booked").length;
  const conversion = Math.round((booked / conversations.length) * 100);

  const stats = [
    { label: "Appointments today", value: today.length, icon: CalendarCheck },
    { label: "Awaiting confirmation", value: pending, icon: Clock },
    { label: "Urgent cases", value: urgent.length, icon: AlertTriangle },
    { label: "Chat to booking rate", value: `${conversion}%`, icon: Percent },
  ];

  return (
    <>
      <PageHeader
        title="Overview"
        description="Today at a glance: who is coming in, and who needs attention first."
      />

      {/* Stats */}
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <li
            key={label}
            className="rounded-2xl border border-neutral-200 bg-white/60 p-4 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
              <Icon className="size-4" aria-hidden />
            </span>
            <p className="mt-3 text-2xl font-bold tracking-tight text-slate-700 dark:text-slate-100">
              {value}
            </p>
            <p className="text-xs text-neutral-500">{label}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's schedule */}
        <section
          aria-labelledby="today-title"
          className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <div className="flex items-center justify-between">
            <h2 id="today-title" className="text-lg font-semibold text-slate-700 dark:text-slate-200">
              Today&apos;s schedule
            </h2>
            <Link
              href="/clinic/appointments"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all <ArrowRight className="size-3" aria-hidden />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {today.map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {a.patient}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {a.when.replace("Today, ", "")} with {a.dentist} · {a.type}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <StatusBadge value={a.status} />
                  <UrgencyBadge value={a.urgency} />
                </div>
              </li>
            ))}
            {today.length === 0 && (
              <li className="py-8 text-center text-sm text-neutral-500">
                No appointments today.
              </li>
            )}
          </ul>
        </section>

        {/* Recent conversations */}
        <section
          aria-labelledby="recent-title"
          className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <div className="flex items-center justify-between">
            <h2 id="recent-title" className="text-lg font-semibold text-slate-700 dark:text-slate-200">
              Recent AI conversations
            </h2>
            <Link
              href="/clinic/conversations"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all <ArrowRight className="size-3" aria-hidden />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {conversations.slice(0, 3).map((c) => (
              <li key={c.id} className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {c.patient}
                  </p>
                  <span className="text-xs text-neutral-500">{c.createdAt}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {c.summary}
                </p>
                <div className="mt-2 flex gap-2">
                  <UrgencyBadge value={c.urgency} />
                  <OutcomeBadge value={c.outcome} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="text-center text-xs text-neutral-500">
        Showing sample data. Connect your database to see real appointments.
      </p>
    </>
  );
};

export default OverviewPage;
