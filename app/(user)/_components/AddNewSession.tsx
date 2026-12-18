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
  Plus,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { doctorAgent } from "./DoctorAgentCard";

const MAX_LENGTH = 500;

// Quick starters so people are not staring at an empty box
const EXAMPLES = [
  "Tooth pain when I drink cold water",
  "Bleeding gums while brushing",
  "I want a routine cleaning",
  "Chipped tooth",
];

const AddNewSession = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [symptomsNote, setSymptomsNote] = useState("");
  const [suggestedDoctor, setSuggestedDoctor] = useState<doctorAgent | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setSymptomsNote("");
    setSuggestedDoctor(null);
    setLoading(false);
    setStarting(false);
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) reset();
  };

  const handleSuggestDoctor = async () => {
    if (!symptomsNote.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/suggest-doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: symptomsNote }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not get a suggestion");
      setSuggestedDoctor(data);
    } catch (err) {
      console.error("Error suggesting doctor:", err);
      setError("We could not find a match right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartSession = async () => {
    if (!suggestedDoctor) return;

    setStarting(true);
    setError(null);
    try {
      const res = await fetch("/api/session-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes: symptomsNote,
          selectedDoctor: suggestedDoctor,
        }),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to create session");

      router.push(`/dashboard/medical-agent/${data.sessionId}`);
    } catch (err) {
      console.error("Error starting session:", err);
      setError("We could not start the session. Please try again.");
      setStarting(false);
    }
  };

  return (
    <div className="flex justify-center">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            size="lg"
            className="gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <Plus className="size-4" aria-hidden />
            Start a Consultation
          </Button>
        </DialogTrigger>

        <DialogContent className="w-full max-w-lg gap-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-0 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950">
          {/* Accent line + soft glow, matching the landing page */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-32 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
          />

          <DialogHeader className="relative space-y-1.5 px-6 pb-2 pt-6 text-left">
            <DialogTitle className="text-xl font-bold tracking-tight text-slate-700 dark:text-slate-200">
              {suggestedDoctor
                ? "Your recommended dentist"
                : "Dental consultation"}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {suggestedDoctor
                ? "Review the match below, then start your voice session."
                : "Tell us what is bothering you and we will match you with the right dentist."}
            </DialogDescription>
          </DialogHeader>

          <div className="relative space-y-4 px-6 py-4">
            {/* Step 1: symptoms */}
            {!suggestedDoctor ? (
              <div className="space-y-3">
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
                    className="resize-none rounded-xl border-neutral-300 bg-white/60 text-sm shadow-sm focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60"
                    value={symptomsNote}
                    onChange={(e) =>
                      setSymptomsNote(e.target.value.slice(0, MAX_LENGTH))
                    }
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                        handleSuggestDoctor();
                      }
                    }}
                    rows={4}
                    disabled={loading}
                  />
                  <p className="text-right text-xs text-neutral-500">
                    {symptomsNote.length}/{MAX_LENGTH}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2" aria-label="Examples">
                  {EXAMPLES.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => setSymptomsNote(example)}
                      disabled={loading}
                      className="rounded-full border border-neutral-200 bg-white/60 px-3 py-1.5 text-xs text-neutral-600 transition-colors hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:text-blue-400"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Step 2: suggested dentist */
              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <Pencil
                    className="mt-0.5 size-4 shrink-0 text-neutral-400"
                    aria-hidden
                  />
                  <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {symptomsNote}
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

                <div className="flex items-center gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 shadow-sm">
                  <Image
                    src={suggestedDoctor.image}
                    alt={suggestedDoctor.name}
                    width={160}
                    height={160}
                    className="size-20 shrink-0 rounded-xl object-cover shadow-sm ring-1 ring-black/5"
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
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                {error}
              </p>
            )}

            {/* Disclaimer */}
            <p className="flex items-start gap-2 text-xs leading-relaxed text-neutral-500">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              General guidance only, not a medical diagnosis. In an emergency,
              call your local emergency number.
            </p>
          </div>

          <DialogFooter className="relative flex-row gap-3 border-t border-neutral-200 bg-neutral-50/60 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-900/40 sm:justify-between">
            <DialogClose asChild>
              <Button variant="outline" className="flex-1">
                Close
              </Button>
            </DialogClose>

            {!suggestedDoctor ? (
              <Button
                className="flex-1 gap-2"
                disabled={!symptomsNote.trim() || loading}
                onClick={handleSuggestDoctor}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Finding a match...
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="size-4" aria-hidden />
                  </>
                )}
              </Button>
            ) : (
              <Button
                className="flex-1 gap-2"
                disabled={starting}
                onClick={handleStartSession}
              >
                {starting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Starting...
                  </>
                ) : (
                  <>Start session</>
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewSession;
