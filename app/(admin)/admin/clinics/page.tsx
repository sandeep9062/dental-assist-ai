import React from "react";
import { Button } from "@/components/ui/button";
import PageHeader from "../_components/PageHeader";
import Pill, { type Tone } from "../_components/Pill";
import { clinics } from "../_data/mock";

export const metadata = { title: "Clinics" };

const STATUS: Record<string, { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "green" },
  trial: { label: "Trial", tone: "blue" },
  paused: { label: "Paused", tone: "neutral" },
};

const ClinicsPage = () => {
  return (
    <>
      <PageHeader
        title="Clinics"
        description="Dental practices using the assistant."
        // TODO: wire to an onboarding form
        action={<Button>Add clinic</Button>}
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {clinics.map((c) => (
          <li key={c.id}>
            <article className="h-full rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">
                    {c.name}
                  </h2>
                  <p className="text-xs text-neutral-500">{c.city}</p>
                </div>
                <Pill tone={STATUS[c.status].tone}>{STATUS[c.status].label}</Pill>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                <div>
                  <dt className="text-xs text-neutral-500">Dentists</dt>
                  <dd className="text-lg font-bold tabular-nums text-slate-700 dark:text-slate-100">
                    {c.dentists}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Appointments this month</dt>
                  <dd className="text-lg font-bold tabular-nums text-slate-700 dark:text-slate-100">
                    {c.appointmentsThisMonth}
                  </dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ClinicsPage;
