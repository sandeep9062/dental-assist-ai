"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Info,
  Loader2,
  Pencil,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { doctorAgent } from "./DoctorAgentCard";

const MAX_LENGTH = 500;

const EXAMPLES = [
  "Tooth pain when I drink cold water",
  "Bleeding gums while brushing",
  "I want a routine cleaning",
  "Chipped tooth",
];

const SuggestedDoctor = () => {
  const [notes, setNotes] = useState("");
  const [suggestedDoctor, setSuggestedDoctor] = useState<doctorAgent | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSuggestDoctor = async () => {
    if (!notes.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/suggest-doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not get a suggestion");
      setSuggestedDoctor(data);
    } catch (err) {
      console.error("Failed to fetch doctor suggestion:", err);
      setError("We could not find a match right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDoctor = async () => {
    if (!suggestedDoctor || starting) return;
    setStarting(true);
    setError(null);
    try {
      const res = await fetch("/api/session-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes,
          selectedDoctor: suggestedDoctor,
        }),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to create session.");

      router.push(`/dashboard/medical-agent/${data.sessionId}`);
    } catch (err) {
      console.error("Error creating chat session:", err);
      setError("We could not start the session. Please try again.");
      setStarting(false);
    }
  };

  return (
    <section
      aria-labelledby="suggest-title"
      className="relative mx-auto mt-10 w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-6 shadow-xl shadow-neutral-900/5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60 dark:shadow-black/30"
    >
      {/* Accent line + glow, same as the rest of the app */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative space-y-5">
        <div className="space-y-1.5 text-center">
          <h2
            id="suggest-title"
            className="text-xl font-bold tracking-tight text-slate-700 dark:text-slate-200"
          >
            {suggestedDoctor
              ? "Your recommended dentist"
              : "Find the right dentist"}
          </h2>
          <p className="text-pretty text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {suggestedDoctor
              ? "Review the match below, then start your voice session."
              : "Describe your concern and we will match you with the right specialist."}
          </p>
        </div>

        {!suggestedDoctor ? (
          <>
            <div className="space-y-1.5">
              <label
                htmlFor="symptoms"
                className="text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                What is the problem?
              </label>
              <Textarea
                id="symptoms"
                placeholder="For example: sharp pain in my lower left tooth for 3 days..."
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, MAX_LENGTH))}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    handleSuggestDoctor();
                  }
                }}
                rows={4}
                disabled={loading}
                className="resize-none rounded-xl border-neutral-300 bg-white/60 text-sm shadow-sm focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
              />
              <p className="text-right text-xs text-neutral-500">
                {notes.length}/{MAX_LENGTH}
              </p>
            </div>

            <div
              className="flex flex-wrap justify-center gap-2"
              aria-label="Examples"
            >
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setNotes(example)}
                  disabled={loading}
                  className="rounded-full border border-neutral-200 bg-white/60 px-3 py-1.5 text-xs text-neutral-600 transition-colors hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  {example}
                </button>
              ))}
            </div>

            <Button
              size="lg"
              onClick={handleSuggestDoctor}
              disabled={loading || !notes.trim()}
              className="w-full gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Finding a match...
                </>
              ) : (
                <>
                  Suggest a dentist
                  <ArrowRight className="size-4" aria-hidden />
                </>
              )}
            </Button>
          </>
        ) : (
          <div className="space-y-4">
            {/* Summary of what the patient wrote, with a way back */}
            <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
              <Pencil
                className="mt-0.5 size-4 shrink-0 text-neutral-400"
                aria-hidden
              />
              <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {notes}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSuggestedDoctor(null);
                  setError(null);
                }}
                className="shrink-0 text-xs font-medium text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400"
              >
                Edit
              </button>
            </div>

            {/* Suggested dentist */}
            <div className="flex items-center gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 shadow-sm">
              <Image
                src={suggestedDoctor.image}
                alt={`Portrait of ${suggestedDoctor.name}`}
                width={160}
                height={160}
                className="size-20 shrink-0 rounded-xl object-cover object-top shadow-sm ring-1 ring-black/5 sm:size-24"
              />
              <div className="min-w-0">
                <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                  <Sparkles className="size-3" aria-hidden />
                  Best match
                </span>
                <p className="truncate text-base font-semibold text-slate-700 dark:text-slate-200">
                  {suggestedDoctor.name}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {suggestedDoctor.specialist}
                </p>
                {suggestedDoctor.description && (
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                    {suggestedDoctor.description}
                  </p>
                )}
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleSelectDoctor}
              disabled={starting}
              className="w-full gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {starting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Starting...
                </>
              ) : (
                <>
                  Start session with {suggestedDoctor.name}
                  <ArrowRight className="size-4" aria-hidden />
                </>
              )}
            </Button>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            {error}
          </p>
        )}

        <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span>
            General guidance only, not a medical diagnosis. In an emergency,
            call your local emergency number.
          </span>
        </p>
      </div>
    </section>
  );
};

export default SuggestedDoctor;
