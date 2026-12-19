import React from "react";
import { Clock } from "lucide-react";
import PageHeader from "../_components/PageHeader";
import { OutcomeBadge, UrgencyBadge } from "../_components/Badges";
import { conversations } from "../_data/mock";

export const metadata = { title: "Conversations" };

const ConversationsPage = () => {
  // Show the most urgent first
  const order = { emergency: 0, soon: 1, routine: 2 } as const;
  const sorted = [...conversations].sort(
    (a, b) => order[a.urgency] - order[b.urgency],
  );

  return (
    <>
      <PageHeader
        title="AI conversations"
        description="Summaries of what patients told the assistant. Urgent cases are listed first."
      />

      <ul className="space-y-3">
        {sorted.map((c) => (
          <li key={c.id}>
            <article className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">
                  {c.patient}
                </h2>
                <div className="flex items-center gap-2">
                  <UrgencyBadge value={c.urgency} />
                  <OutcomeBadge value={c.outcome} />
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {c.summary}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-neutral-500">
                <Clock className="size-3.5" aria-hidden />
                {c.createdAt} · {c.duration} call
              </p>
            </article>
          </li>
        ))}
      </ul>

      <p className="text-center text-xs text-neutral-500">
        AI summaries are general guidance for staff, not diagnoses. Always
        review with the patient.
      </p>
    </>
  );
};

export default ConversationsPage;
