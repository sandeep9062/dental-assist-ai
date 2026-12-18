"use client";

import React, { useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";
import { motion, useReducedMotion } from "motion/react";
import {
  IconDental,
  IconMicrophone,
  IconCalendarEvent,
  IconNotes,
  IconPill,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { UserDetailContext } from "@/context/UserDetailContext";

// Shape of the existing /api/session-chat response (unchanged)
type SessionItem = {
  id: number;
  notes: string;
  report: {
    chiefComplaint: string;
    medicationsMentioned: string[];
    recommendations: string[];
    summary: string;
    possibleConditions: string[];
  };
  selectedDoctor: {
    name: string;
    specialist: string;
  };
  createdOn: string;
};

export function MedAssistBentoGrid() {
  const { userDetail } = useContext(UserDetailContext);
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchSessionList = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(false);
    try {
      const result = await axios.get("/api/session-chat?sessionId=all", {
        withCredentials: true,
        signal,
      });
      setSessions(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      if (axios.isCancel(err)) return;
      console.error("Failed to fetch history list:", err);
      setError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Signed-out visitors have nothing to fetch, so show the cards right away
    // instead of leaving the loading skeleton on screen forever.
    if (!userDetail) {
      setSessions([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    fetchSessionList(controller.signal);
    return () => controller.abort();
  }, [userDetail, fetchSessionList]);

  const latest = sessions[0];

  const items = [
    {
      title: "Dental Symptom Check",
      description:
        "Describe tooth pain, bleeding gums, or sensitivity and get guidance on what to do next.",
      header: <ConcernPanel session={latest} />,
      className: "md:col-span-1",
      icon: <IconDental className="h-4 w-4 text-blue-500" />,
    },
    {
      title: "Voice Dental Consult",
      description:
        "Talk through your problem by voice and get matched with the right dentist.",
      header: <ConsultPanel session={latest} />,
      className: "md:col-span-1",
      icon: <IconMicrophone className="h-4 w-4 text-green-500" />,
    },
    {
      title: "Appointment Booking",
      description:
        "Pick a time that suits you and get reminders before your visit.",
      header: <AppointmentPanel />,
      className: "md:col-span-1",
      icon: <IconCalendarEvent className="h-4 w-4 text-purple-500" />,
    },
    {
      title: "Visit Summaries",
      description:
        "Get a clear summary and care tips after every consultation.",
      header: <SummaryPanel session={latest} />,
      className: "md:col-span-2",
      icon: <IconNotes className="h-4 w-4 text-red-500" />,
    },
    {
      title: "Medication & Aftercare",
      description:
        "Keep track of prescriptions and aftercare instructions in one place.",
      header: <MedicationPanel session={latest} />,
      className: "md:col-span-1",
      icon: <IconPill className="h-4 w-4 text-yellow-500" />,
    },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {error && !loading && (
        <div
          role="alert"
          className="mx-auto mb-4 flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50/50 px-4 py-3 text-sm text-red-600 dark:border-red-900/40 dark:bg-red-900/10"
        >
          <span>We couldn&apos;t load your recent consultations.</span>
          <button
            type="button"
            onClick={() => fetchSessionList()}
            className="rounded-md px-2 py-1 font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            Try again
          </button>
        </div>
      )}

      {loading ? (
        <div
          aria-busy="true"
          aria-label="Loading features"
          className="mx-auto mb-8 grid max-w-4xl grid-cols-1 gap-4 md:auto-rows-[22rem] md:grid-cols-3"
        >
          {items.map((item, i) => (
            <div
              key={i}
              className={cn(
                "animate-pulse rounded-xl bg-[#F07832] p-6 shadow-inner dark:bg-[#F07832]",
                "h-56 md:h-auto",
                item.className,
              )}
            />
          ))}
        </div>
      ) : (
        <BentoGrid className="mx-auto mb-8 max-w-4xl md:auto-rows-[22rem]">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={<span className="text-sm">{item.description}</span>}
              header={item.header}
              className={item.className}
              icon={item.icon}
            />
          ))}
        </BentoGrid>
      )}
    </div>
  );
}

/* ---------- Shared card panel ---------- */

type PanelProps = {
  title: string;
  /** Full class strings so Tailwind can see them at build time */
  surface: string;
  titleColor: string;
  centered?: boolean;
  children: React.ReactNode;
};

function Panel({ title, surface, titleColor, centered, children }: PanelProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      {...(reduceMotion
        ? {}
        : {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.3 },
          })}
      className={cn(
        "flex h-full min-h-[8rem] w-full flex-col gap-3 overflow-hidden rounded-lg border border-black/5 p-4 dark:border-white/5",
        centered && "items-center justify-center text-center",
        surface,
      )}
    >
      <h3 className={cn("text-sm font-semibold", titleColor)}>{title}</h3>
      {children}
    </motion.div>
  );
}

const bodyText = "text-xs leading-relaxed text-gray-700 dark:text-gray-300";
const mutedText = "text-xs leading-relaxed text-gray-600 dark:text-gray-400";

function BulletList({ items, empty }: { items?: string[]; empty: string }) {
  if (!items?.length) return <p className={mutedText}>{empty}</p>;
  return (
    <ul className={cn(mutedText, "space-y-1.5")}>
      {items.slice(0, 5).map((item, idx) => (
        <li key={idx} className="flex gap-2">
          <span
            aria-hidden
            className="mt-[0.45em] size-1 shrink-0 rounded-full bg-current opacity-60"
          />
          <span className="line-clamp-2">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Panels ---------- */

const ConcernPanel = ({ session }: { session?: SessionItem }) => (
  <Panel
    title="Reported Concern"
    surface="bg-[#F07832]/30 dark:bg-[#F07832]/20"
    titleColor="text-blue-600"
  >
    {session?.report?.chiefComplaint && (
      <p className={cn(bodyText, "line-clamp-2")}>
        {session.report.chiefComplaint}
      </p>
    )}
    <p className={bodyText}>Points to discuss with your dentist:</p>
    <BulletList
      items={session?.report?.possibleConditions}
      empty="No consultations yet"
    />
  </Panel>
);

const ConsultPanel = ({ session }: { session?: SessionItem }) => (
  <Panel
    title="Latest Consult"
    surface="bg-green-50/30 dark:bg-green-900/20"
    titleColor="text-green-600"
  >
    {session ? (
      <div className="space-y-2">
        <p className={bodyText}>
          Matched Dentist:{" "}
          <strong>{session.selectedDoctor?.name || "Not yet matched"}</strong>
        </p>
        <p className={mutedText}>
          Specialty: {session.selectedDoctor?.specialist || "Not available"}
        </p>
      </div>
    ) : (
      <p className={mutedText}>No consultations yet</p>
    )}
  </Panel>
);

const AppointmentPanel = () => (
  <Panel
    title="Next Appointment"
    surface="bg-purple-50/30 dark:bg-purple-900/20"
    titleColor="text-purple-600"
    centered
  >
    <div className="space-y-1">
      <p className={bodyText}>
        <strong>Check-up &amp; cleaning</strong>
      </p>
      <p className={bodyText}>Tomorrow, 10:30 AM</p>
      <p className={mutedText}>Reminder 2 hours before</p>
    </div>
    <p className="text-[11px] text-gray-500 dark:text-gray-500">Sample data</p>
  </Panel>
);

const SummaryPanel = ({ session }: { session?: SessionItem }) => (
  <Panel
    title="Latest Visit Summary"
    surface="bg-red-50/30 dark:bg-red-900/20"
    titleColor="text-red-600"
  >
    {session?.report ? (
      <>
        <p className={cn(bodyText, "line-clamp-3")}>
          <span className="font-medium">Summary:</span> {session.report.summary}
        </p>
        <div className="min-h-0">
          <p className={mutedText}>Care tips:</p>
          <ul className={cn(mutedText, "mt-1 list-inside list-disc space-y-1")}>
            {(session.report.recommendations ?? [])
              .slice(0, 3)
              .map((rec, idx) => (
                <li key={idx} className="line-clamp-2">
                  {rec}
                </li>
              ))}
          </ul>
        </div>
      </>
    ) : (
      <p className={mutedText}>No visit summaries yet</p>
    )}
  </Panel>
);

const MedicationPanel = ({ session }: { session?: SessionItem }) => (
  <Panel
    title="Medication & Aftercare"
    surface="bg-yellow-50/30 dark:bg-yellow-900/20"
    titleColor="text-yellow-600"
  >
    <BulletList
      items={session?.report?.medicationsMentioned}
      empty="No medications mentioned"
    />
  </Panel>
);
