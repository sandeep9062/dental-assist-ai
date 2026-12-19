import React from "react";

type Props = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

const PageHeader = ({ title, description, action }: Props) => (
  <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="space-y-1.5">
      <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300">
        {title}
      </h1>
      {description && (
        <p className="max-w-xl text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
          {description}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </header>
);

export default PageHeader;
