import React from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
};

const StatCard = ({ label, value, icon: Icon, hint }: Props) => (
  <li className="rounded-2xl border border-neutral-200 bg-white/60 p-4 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
    <span className="flex size-9 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
      <Icon className="size-4" aria-hidden />
    </span>
    <p className="mt-3 text-2xl font-bold tracking-tight text-slate-700 dark:text-slate-100">
      {value}
    </p>
    <p className="text-xs text-neutral-500">{label}</p>
    {hint && <p className="mt-1 text-xs text-blue-600 dark:text-blue-400">{hint}</p>}
  </li>
);

export default StatCard;
