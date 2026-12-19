import React from "react";
import { CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "../_components/PageHeader";
import { dentists } from "../_data/mock";
import { cn } from "@/lib/utils";

export const metadata = { title: "Dentists" };

const DentistsPage = () => {
  return (
    <>
      <PageHeader
        title="Dentists"
        description="Who is working, their hours, and how busy they are today."
        // TODO: wire this button to an add-dentist form
        action={<Button>Add dentist</Button>}
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dentists.map((d) => (
          <li key={d.id}>
            <article className="h-full rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-blue-500/10 text-sm font-semibold text-blue-500">
                    {d.name.replace("Dr. ", "").charAt(0)}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">
                      {d.name}
                    </h2>
                    <p className="text-xs text-neutral-500">{d.specialty}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                    d.available
                      ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-950/40 dark:text-green-300"
                      : "border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full",
                      d.available ? "bg-green-500" : "bg-neutral-400",
                    )}
                  />
                  {d.available ? "Available" : "Off today"}
                </span>
              </div>

              <dl className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-sm dark:border-neutral-800">
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <Clock className="size-4 text-neutral-400" aria-hidden />
                  <dt className="sr-only">Hours</dt>
                  <dd>{d.hours}</dd>
                </div>
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <CalendarDays className="size-4 text-neutral-400" aria-hidden />
                  <dt className="sr-only">Appointments today</dt>
                  <dd>{d.appointmentsToday} appointments today</dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
};

export default DentistsPage;
