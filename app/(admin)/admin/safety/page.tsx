import React from "react";
import { Info } from "lucide-react";
import PageHeader from "../_components/PageHeader";
import Pill, { type Tone } from "../_components/Pill";
import { flags, type FlagReason } from "../_data/mock";

export const metadata = { title: "AI safety" };

const REASON_TONE: Record<FlagReason, Tone> = {
  "Emergency symptoms": "red",
  "Possible diagnosis given": "red",
  "Patient asked for a human": "blue",
  "Low confidence answer": "amber",
};

const SafetyPage = () => {
  const open = flags.filter((f) => f.status === "open");
  const reviewed = flags.filter((f) => f.status === "reviewed");

  const Section = ({
    title,
    items,
  }: {
    title: string;
    items: typeof flags;
  }) => (
    <section aria-label={title} className="space-y-3">
      <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
        {title}{" "}
        <span className="text-sm font-normal text-neutral-500">
          ({items.length})
        </span>
      </h2>
      <ul className="space-y-3">
        {items.map((f) => (
          <li key={f.id}>
            <article className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {f.patient}
                  </h3>
                  <Pill tone={REASON_TONE[f.reason]}>{f.reason}</Pill>
                </div>
                <span className="text-xs text-neutral-500">{f.when}</span>
              </div>
              <p className="mt-3 border-l-2 border-blue-500/40 pl-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {f.excerpt}
              </p>
            </article>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-2xl border border-dashed border-neutral-300 py-10 text-center text-sm text-neutral-500 dark:border-neutral-700">
            Nothing here.
          </li>
        )}
      </ul>
    </section>
  );

  return (
    <>
      <PageHeader
        title="AI safety"
        description="Conversations the system flagged for a human to review. Check emergencies first."
      />

      <Section title="Needs review" items={open} />
      <Section title="Reviewed" items={reviewed} />

      <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span>
          Flags come from automated checks and can be wrong in both directions.
          Review regularly and use findings to improve the assistant&apos;s
          prompts.
        </span>
      </p>
    </>
  );
};

export default SafetyPage;
