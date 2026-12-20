"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Loader2, Mic, Trash2 } from "lucide-react";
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

  return (
    <>
      <PageHeader
        title="AI agents"
        description="The AI dental specialists patients can talk to: their voice, description and instructions."
        action={
          <Link href="/admin/ai-agents/agent">
            <Button>Add agent</Button>
          </Link>
        }
      />

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300">
          {error}
        </div>
      )}

      <ul className="grid gap-4 lg:grid-cols-2">
        {agents.map((agent) => {
          const isDeleting = deletingId === agent.id;

          return (
            <li key={agent.id}>
              <article className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
                <div className="flex items-start gap-4">
                  <Image
                    src={agent.image}
                    alt={`Portrait of ${agent.name}`}
                    width={96}
                    height={96}
                    unoptimized
                    className="size-16 shrink-0 rounded-xl object-cover object-top ring-1 ring-black/5"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-base font-semibold text-slate-700 dark:text-slate-200">
                      {agent.name}
                    </h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {agent.specialist}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                      <Mic className="size-3" aria-hidden />
                      <span className="sr-only">Voice ID:</span>
                      <code className="font-mono">{agent.voiceId}</code>
                    </p>
                    {!agent.active && (
                      <p className="mt-2 text-xs font-medium text-red-600 dark:text-red-400">
                        Inactive
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {/* Edit form reads ?agentId= */}
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/ai-agents/agent?agentId=${agent.id}`}>
                        Edit
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(agent)}
                      disabled={deletingId !== null}
                      aria-label={`Delete ${agent.name}`}
                    >
                      {isDeleting ? (
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                      ) : (
                        <Trash2 className="size-4" aria-hidden />
                      )}
                      <span className="sr-only sm:not-sr-only">
                        {isDeleting ? "Deleting…" : "Delete"}
                      </span>
                    </Button>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {agent.description}
                </p>

                <details className="group mt-4 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                    View instructions (prompt)
                    <span
                      aria-hidden
                      className="text-lg leading-none text-blue-500 transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <pre className="mt-3 max-h-64 overflow-y-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {agent.agentPrompt}
                  </pre>
                </details>
              </article>
            </li>
          );
        })}
        {agents.length === 0 && !loading && !error && (
          <li className="px-4 py-12 text-center text-sm text-neutral-500">
            No AI agents found in the database.
          </li>
        )}
      </ul>

      {loading && (
        <p className="px-4 py-12 text-center text-sm text-neutral-500">
          Loading agents…
        </p>
      )}

      {/* Prompt safety checklist */}
      <section
        aria-labelledby="checklist-title"
        className="rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
      >
        <h2
          id="checklist-title"
          className="text-lg font-semibold text-slate-700 dark:text-slate-200"
        >
          Prompt safety checklist
        </h2>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          Review every agent&apos;s instructions against these before launch and
          after any change.
        </p>
        <ul className="mt-4 space-y-3">
          {PROMPT_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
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
