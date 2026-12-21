import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MessagesSquare,
  ShieldAlert,
  Users,
} from "lucide-react";
import PageHeader from "./_components/PageHeader";
import StatCard from "./_components/StatCard";
import Pill from "./_components/Pill";
import { clinics, flags, users, weeklyConsultations } from "./_data/mock";

export const metadata = { title: "Admin overview" };

const OverviewPage = () => {
  const openFlags = flags.filter((f) => f.status === "open");
  const max = Math.max(...weeklyConsultations.map((d) => d.value));
  const total = weeklyConsultations.reduce((sum, d) => sum + d.value, 0);

  return (
    <>
      <PageHeader
        title="Platform overview"
        description="How the platform is doing: users, clinics, consultations and AI safety."
      />

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total users" value={users.length} icon={Users} />
        <StatCard
          label="Active clinics"
          value={clinics.filter((c) => c.status === "active").length}
          icon={Building2}
        />
        <StatCard
          label="Consultations this week"
          value={total}
          icon={MessagesSquare}
        />
        <StatCard
          label="Open safety flags"
          value={openFlags.length}
          icon={ShieldAlert}
          hint={openFlags.length > 0 ? "Needs review" : undefined}
        />
      </ul>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Weekly chart */}
        <section
          aria-labelledby="chart-title"
          className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm lg:col-span-3 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <h2
            id="chart-title"
            className="text-lg font-semibold text-slate-700 dark:text-slate-200"
          >
            Consultations this week
          </h2>
          <ul
            className="mt-6 flex h-48 items-end gap-3"
            aria-label="Consultations per day"
          >
            {weeklyConsultations.map((d) => (
              <li
                key={d.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs tabular-nums text-neutral-500">
                  {d.value}
                </span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-blue-400"
                  style={{ height: `${(d.value / max) * 100}%` }}
                />
                <span className="text-xs text-neutral-500">{d.day}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Needs attention */}
        <section
          aria-labelledby="attention-title"
          className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <div className="flex items-center justify-between">
            <h2
              id="attention-title"
              className="text-lg font-semibold text-slate-700 dark:text-slate-200"
            >
              Needs attention
            </h2>
            <Link
              href="/admin/safety"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all <ArrowRight className="size-3" aria-hidden />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {openFlags.map((f) => (
              <li key={f.id} className="py-3">
                <div className="flex items-center justify-between gap-2">
                  <Pill
                    tone={f.reason === "Emergency symptoms" ? "red" : "amber"}
                  >
                    {f.reason}
                  </Pill>
                  <span className="text-xs text-neutral-500">{f.when}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {f.excerpt}
                </p>
              </li>
            ))}
            {openFlags.length === 0 && (
              <li className="py-8 text-center text-sm text-neutral-500">
                All clear.
              </li>
            )}
          </ul>
        </section>
      </div>

      <p className="text-center text-xs text-neutral-500">
        Showing sample data. Connect your database to see real numbers.
      </p>
    </>
  );
};

export default OverviewPage;
