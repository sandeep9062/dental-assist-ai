import React from "react";
import HistoryList from "./_components/HistoryList";
import DoctorAgentList from "./_components/DoctorAgentList";
import AddNewSession from "./_components/AddNewSession";

const Dashboard = () => {
  return (
    <div className="relative mx-auto w-full  space-y-12 px-4 py-8 md:space-y-16 md:px-6 md:py-12">
      {/* Soft glow behind the page header */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-56 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      {/* Page header */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-700 md:text-4xl dark:text-slate-300">
            Your dental dashboard
          </h1>
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
            Start a new voice consultation, revisit past conversations or pick a
            specialist.
          </p>
        </div>
        <div className="shrink-0">
          <AddNewSession />
        </div>
      </header>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

      {/* History */}
      <section aria-labelledby="history-title" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="history-title"
            className="text-xl font-bold tracking-tight text-slate-700 md:text-2xl dark:text-slate-300"
          >
            Recent consultations
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Your past sessions with our AI dental assistant.
          </p>
        </div>
        <HistoryList />
      </section>

      {/* Specialists */}
      <DoctorAgentList />
    </div>
  );
};

export default Dashboard;
