"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import DoctorAgentCard from "./DoctorAgentCard";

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

const gridClass =
  "relative grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

const DoctorAgentList = () => {
  const [agents, setAgents] = useState<DbAgent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadAgents = async () => {
      try {
        const res = await fetch("/api/admin/ai-agents", {
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(
            res.status === 401 || res.status === 403
              ? "You don't have access to the specialist list. Try signing in again."
              : "We couldn't load the specialists. Check your connection and try again.",
          );
        }

        const data: { agents?: DbAgent[] } = await res.json();
        setAgents((data.agents ?? []).filter((agent) => agent.active));
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("DoctorAgentList:", err);
        setError(
          err instanceof Error
            ? err.message
            : "We couldn't load the specialists. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadAgents();
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div role="status" className={gridClass}>
          <span className="sr-only">Loading specialists</span>
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              aria-hidden
              className="aspect-[3/4] w-full max-w-xs rounded-3xl bg-neutral-200 motion-safe:animate-pulse dark:bg-neutral-800"
            />
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div
          role="alert"
          className="relative flex flex-col items-center gap-4 py-10 text-center"
        >
          <p className="max-w-md text-sm text-neutral-600 dark:text-neutral-400">
            {error}
          </p>
          <Button onClick={retry}>Try again</Button>
        </div>
      );
    }

    if (agents.length === 0) {
      return (
        <div className="relative flex flex-col items-center gap-4 py-10 text-center">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            No specialists are available right now.
          </p>
          <Button variant="outline" onClick={retry}>
            Refresh
          </Button>
        </div>
      );
    }

    return (
      <ul className={gridClass}>
        {agents.map((doctor) => (
          <li key={doctor.id} className="flex w-full justify-center">
            <DoctorAgentCard doctor={doctor} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section
      aria-labelledby="specialists-title"
      className="relative px-2 sm:px-4 lg:px-6"
    >
      {/* Soft glow behind the heading, same as the landing page */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-[min(80vw,32rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto mb-8 max-w-2xl text-center md:mb-12">
        <h2
          id="specialists-title"
          className="text-balance text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300"
        >
          Choose your AI dental specialist
        </h2>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
          Each specialist focuses on a different area of dental care. Pick the
          one that fits your concern and start a voice consultation.
        </p>
        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>

      {renderContent()}
    </section>
  );
};

export default DoctorAgentList;
