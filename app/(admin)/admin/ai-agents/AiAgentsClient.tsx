"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  FileText,
  Loader2,
  Mic,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import PageHeader from "../_components/PageHeader";

const PROMPT_CHECKLIST = [
  "Says clearly it is an AI and gives general guidance only",
  "Never diagnoses or prescribes medication",
  "Tells the patient to call emergency services for swelling, trouble breathing, heavy bleeding or injury",
  "Offers to book an appointment or connect a human",
  "Asks about pain level, duration and swelling before suggesting a visit type",
];

// Portrait card grid, shared by the agent list and the loading skeleton
const GRID =
  "grid gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]";
// 4fr image + 1fr details = 80% / 20%
const CARD =
  "mx-auto grid aspect-[3/4] w-full max-w-sm grid-rows-[minmax(0,4fr)_minmax(0,1fr)] overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900";

type DbAgent = {
  id: number;
  name: string;
  image: string;
  specialist: string;
  description: string;
  voiceId: string;
  agentPrompt: string;
  promptVersion: number;
  active: boolean;
  createdAt: string | null;
  updatedAt: string | null;
};

export default function AiAgentsClient() {
  const [agents, setAgents] = useState<DbAgent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [viewing, setViewing] = useState<DbAgent | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadAgents = async () => {
      try {
        const res = await fetch("/api/admin/ai-agents", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load agents");
        }

        const data = await res.json();
        const dbAgents: DbAgent[] = data?.agents ?? [];

        if (!cancelled) {
          setAgents(dbAgents);
          setError(null);
        }
      } catch (err) {
        console.error("Error loading agents:", err);
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load agents",
          );
          setAgents([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAgents();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (agent: DbAgent) => {
    const confirmed = window.confirm(
      `Delete "${agent.name}"? This cannot be undone.`,
    );
    if (!confirmed) return;

    setDeletingId(agent.id);

    try {
      const res = await fetch(`/api/admin/ai-agents?id=${agent.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete agent");
      }

      // Remove the card without refetching the whole list
      setAgents((prev) => prev.filter((a) => a.id !== agent.id));
      toast.success("AI agent deleted");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete agent",
      );
    } finally {
      setDeletingId(null);
    }
  };

  const activeCount = agents.filter((a) => a.active).length;

  return (
    <>
      <PageHeader
        title="AI agents"
        description="The AI dental specialists patients can talk to: their voice, description and instructions."
        action={
          <Button asChild>
            <Link href="/admin/ai-agents/agent">
              <Plus className="size-4" aria-hidden />
              Add agent
            </Link>
          </Button>
        }
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!loading && agents.length > 0 && (
        <p className="text-sm text-neutral-500">
          {agents.length} {agents.length === 1 ? "agent" : "agents"} ·{" "}
          {activeCount} active
        </p>
      )}

      {loading ? (
        <div role="status" className={GRID}>
          <span className="sr-only">Loading agents…</span>
          {[0, 1, 2].map((i) => (
            <div key={i} aria-hidden className={`${CARD} animate-pulse`}>
              <div className="bg-neutral-200 dark:bg-neutral-800" />
              <div className="flex flex-col justify-center gap-2 px-4">
                <div className="h-3.5 w-1/2 rounded bg-neutral-200 dark:bg-neutral-800" />
                <div className="h-3 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className={GRID}>
          {agents.map((agent) => {
            const isDeleting = deletingId === agent.id;

            return (
              <li key={agent.id}>
                <article
                  className={`${CARD} group shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/15`}
                >
                  <div className="relative min-h-0 overflow-hidden bg-gradient-to-br from-blue-100 to-sky-50 dark:from-blue-950 dark:to-neutral-900">
                    {agent.image ? (
                      <Image
                        src={agent.image}
                        alt={`Portrait of ${agent.name}`}
                        fill
                        sizes="(min-width: 640px) 24rem, 100vw"
                        unoptimized
                        className={`object-cover object-top transition duration-500 group-hover:scale-105 ${
                          agent.active ? "" : "grayscale"
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex h-full items-center justify-center text-6xl font-semibold text-blue-500/60"
                      >
                        {agent.name.charAt(0)}
                      </span>
                    )}

                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent"
                    />

                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur">
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full ${
                          agent.active ? "bg-emerald-500" : "bg-red-500"
                        }`}
                      />
                      {agent.active ? "Active" : "Inactive"}
                    </span>

                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                      <p className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-xs text-white backdrop-blur">
                        <Mic className="size-3 shrink-0" aria-hidden />
                        <span className="sr-only">Voice ID:</span>
                        <code className="truncate font-mono">
                          {agent.voiceId}
                        </code>
                      </p>
                      <button
                        type="button"
                        onClick={() => setViewing(agent)}
                        aria-label={`View details for ${agent.name}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-neutral-800 backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <FileText className="size-3" aria-hidden />
                        Details
                      </button>
                    </div>
                  </div>

                  <div className="flex min-h-0 items-center justify-between gap-3 px-4">
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-slate-800 dark:text-slate-100">
                        {agent.name}
                      </h2>
                      <p className="truncate text-sm text-neutral-500 dark:text-neutral-400">
                        {agent.specialist}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {/* Edit form reads ?agentId= */}
                      <Button variant="outline" size="icon" asChild>
                        <Link
                          href={`/admin/ai-agents/agent?agentId=${agent.id}`}
                          aria-label={`Edit ${agent.name}`}
                          title="Edit"
                        >
                          <Pencil className="size-4" aria-hidden />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(agent)}
                        disabled={deletingId !== null}
                        aria-label={`Delete ${agent.name}`}
                        title="Delete"
                        className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/40"
                      >
                        {isDeleting ? (
                          <Loader2
                            className="size-4 animate-spin"
                            aria-hidden
                          />
                        ) : (
                          <Trash2 className="size-4" aria-hidden />
                        )}
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
          {agents.length === 0 && !error && (
            <li className="col-span-full rounded-3xl border border-dashed border-neutral-300 px-4 py-16 text-center text-sm text-neutral-500 dark:border-neutral-700">
              No AI agents yet. Use “Add agent” to create the first one.
            </li>
          )}
        </ul>
      )}

      {viewing && (
        <AgentDetails agent={viewing} onClose={() => setViewing(null)} />
      )}

      {/* Prompt safety checklist */}
      <section
        aria-labelledby="checklist-title"
        className="rounded-3xl border border-blue-200/70 bg-blue-50/50 p-6 dark:border-blue-900/50 dark:bg-blue-950/20"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 size-6 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden
          />
          <div>
            <h2
              id="checklist-title"
              className="text-lg font-semibold text-slate-800 dark:text-slate-100"
            >
              Prompt safety checklist
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Review every agent&apos;s instructions against these before launch
              and after any change.
            </p>
          </div>
        </div>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {PROMPT_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl bg-white/80 p-3 text-sm text-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-300"
            >
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-blue-500"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function AgentDetails({
  agent,
  onClose,
}: {
  agent: DbAgent;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A click on the backdrop targets the dialog element itself
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="agent-details-title"
      className="m-auto w-[min(40rem,calc(100%-2rem))] rounded-3xl border border-neutral-200 bg-white p-0 text-left shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="agent-details-title"
              className="text-lg font-semibold text-slate-800 dark:text-slate-100"
            >
              {agent.name}
            </h2>
            <p className="text-sm text-neutral-500">
              {agent.specialist} · Prompt v{agent.promptVersion}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => ref.current?.close()}
            aria-label="Close"
          >
            <X className="size-4" aria-hidden />
          </Button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {agent.description}
        </p>

        <h3 className="mt-5 text-sm font-medium text-slate-700 dark:text-slate-200">
          Instructions (prompt)
        </h3>
        <pre className="mt-2 max-h-[45vh] overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-neutral-50 p-4 font-sans text-xs leading-relaxed text-neutral-600 dark:bg-neutral-950/60 dark:text-neutral-400">
          {agent.agentPrompt}
        </pre>
      </div>
    </dialog>
  );
}
