import AppHeader from "@/app/(routes)/dashboard/_components/AppHeader";
import AddNewSession from "../_components/AddNewSession";
import HistoryList from "../_components/HistoryList";
export const metadata = {
  title: "Consultation history",
  description: "Review your past consultations with the AI dental assistant.",
};

const HistoryPage = () => {
  return (
    <>
      <AppHeader />

      <div className="relative mx-auto w-full max-w-4xl space-y-8 px-4 py-8 md:space-y-10 md:px-6 md:py-12">
        {/* Soft glow behind the page header */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-[min(90vw,40rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />

        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-700 md:text-4xl dark:text-slate-300">
              Consultation history
            </h1>
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
              Every conversation with our AI dental assistant, in one place.
            </p>
          </div>
          <div className="shrink-0">
            <AddNewSession />
          </div>
        </header>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <section aria-label="Past consultations">
          <HistoryList />
        </section>
      </div>
    </>
  );
};

export default HistoryPage;
