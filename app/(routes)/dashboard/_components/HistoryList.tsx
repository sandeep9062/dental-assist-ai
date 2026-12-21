"use client";

import axios from "axios";
import Link from "next/link";
import React, { useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { AlertCircle, ArrowRight, CalendarDays, RotateCw, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AddNewSession from "./AddNewSession";
import { UserDetailContext } from "@/context/UserDetailContext";

type SessionItem = {
  id: number;
  sessionId: string;
  notes: string;
  report: {
    chiefComplaint: string;
    summary?: string;
    severity?: string;
    symptoms?: string[];
    recommendations?: string[];
    affectedTeeth?: { tooth: string; problems: string[] }[];
  };
  selectedDoctor: {
    name: string;
    specialist: string;
  };
  createdOn: string;
  status?: string;
  endedAt?: string | null;
};

const severityColor = (severity: string) => {
  switch (severity?.toLowerCase()) {
    case "mild":
      return "bg-green-50/50 text-green-700 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800";
    case "moderate":
      return "bg-amber-50/50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800";
    case "severe":
      return "bg-red-50/50 text-red-700 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800";
    default:
      return "bg-neutral-50 text-neutral-600 border-neutral-100 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700";
  }
};

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const HistoryList = () => {
  const [historyList, setHistoryList] = useState<SessionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { userDetail } = useContext(UserDetailContext);

  const fetchHistoryList = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const result = await axios.get("/api/session-chat?sessionId=all", {
        withCredentials: true,
      });
      setHistoryList(result.data);
    } catch (err) {
      console.error("Failed to fetch history list:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userDetail) return;
    fetchHistoryList();
  }, [userDetail, fetchHistoryList]);

  // Loading skeletons, so the empty state does not flash before data arrives
  if (loading) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading history">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-neutral-200 bg-white/60 p-4 dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                <div className="h-3 w-1/4 rounded bg-neutral-200 dark:bg-neutral-800" />
              </div>
            </div>
            <div className="mt-4 h-3 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
        ))}
      </div>
    );
  }

  // Error state with retry
  if (error) {
    return (
      <div
        role="alert"
        className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-900/50 dark:bg-red-950/30"
      >
        <AlertCircle className="size-8 text-red-500" aria-hidden />
        <p className="text-sm text-red-700 dark:text-red-300">
          We could not load your consultations.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchHistoryList}
          className="gap-2"
        >
          <RotateCw className="size-4" aria-hidden />
          Try again
        </Button>
      </div>
    );
  }

  // Empty state
  if (historyList.length === 0) {
    return (
      <div className="relative mx-auto flex max-w-md flex-col items-center space-y-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 px-6 py-10 text-center backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />
        <Image
          src="/medical-assistance.png"
          alt=""
          width={160}
          height={160}
          className="relative mx-auto"
        />
        <h2 className="relative text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
          No consultations yet
        </h2>
        <p className="relative text-pretty text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Describe your dental concern to our AI assistant and get guided to the
          right care. Your past consultations will show up here.
        </p>
        <div className="relative pt-2">
          <AddNewSession />
        </div>
      </div>
    );
  }

  // List
  return (
    <ul className="space-y-3">
      {historyList.map((item) => {
        const doctorName = item.selectedDoctor?.name || "AI dental assistant";
        const complaint = item.report?.chiefComplaint || item.notes;
        const date = formatDate(item.createdOn);

        return (
          <li key={item.id}>
            <Link
              href={`/dashboard/report/${item.sessionId}`}
              className="block"
            >
              <article className="group rounded-2xl border border-neutral-200 bg-white/60 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60 cursor-pointer">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <Stethoscope className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-slate-700 dark:text-slate-200">
                        {doctorName}
                      </h3>
                      {item.selectedDoctor?.specialist && (
                        <p className="truncate text-xs text-neutral-500">
                          {item.selectedDoctor.specialist}
                        </p>
                      )}
                    </div>
                  </div>

                  {date && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-200 px-2.5 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                      <CalendarDays className="size-3.5" aria-hidden />
                      <time dateTime={item.createdOn}>{date}</time>
                    </span>
                  )}

                  <ArrowRight className="size-4 shrink-0 text-neutral-400 group-hover:text-blue-500 transition-colors" aria-hidden />
                </div>

                {complaint && (
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Concern:{" "}
                    </span>
                    {complaint}
                  </p>
                )}
              </article>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default HistoryList;
