"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, CircleAlert, FileText, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

type ReportDetails = {
  chiefComplaint: string;
  summary: string;
  symptoms: string[];
  duration: string;
  severity: string;
  affectedTeeth: { tooth: string; problems: string[] }[];
  medicationsMentioned: string[];
  medicationDetails: { medication: string; dosage: string; timing: string }[];
  recommendations: string[];
  possibleConditions: string[];
  sessionId: string;
  agent: string;
  user: string;
  timestamp: string;
};

type SessionItem = {
  id: number;
  sessionId: string;
  notes: string;
  report: ReportDetails | null;
  selectedDoctor: {
    name: string;
    specialist: string;
    image?: string;
  };
  conversation: Array<{ role: string; text: string }> | null;
  createdOn: string;
  status: string;
  endedAt: string | null;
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

const formatDateTime = (value: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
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

const ReportDetailPage = () => {
  const [session, setSession] = useState<SessionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const pathname = window.location.pathname;
    const match = pathname.match(/\/dashboard\/report\/([^\/]+)/);
    const sessionId = match ? match[1] : null;

    if (!sessionId) {
      setError(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    axios
      .get(`/api/session-chat?sessionId=${encodeURIComponent(sessionId)}`, {
        withCredentials: true,
      })
      .then((response) => {
        setSession(response.data);
      })
      .catch((err) => {
        console.error("Failed to fetch session:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" aria-hidden />
        <p className="mt-4 text-sm text-neutral-500">Loading report...</p>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="size-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <CircleAlert className="size-8 text-red-500" aria-hidden />
        </div>
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          Report not found
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          We could not load this consultation report.
        </p>
        <Button
          asChild
          variant="outline"
          className="mt-4 gap-2"
        >
          <Link href="/dashboard">
            <ArrowLeft className="size-4" aria-hidden /> Back to dashboard
          </Link>
        </Button>
      </div>
    );
  }

  const report = session.report;
  const doctor = session.selectedDoctor;
  const complaint = report?.chiefComplaint || session.notes || "No details available";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 hover:dark:text-blue-300"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back to consultations
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-700 dark:text-slate-200">
            Consultation Report
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Session ID: {session.sessionId}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant={
              session.status === "completed"
                ? "default"
                : session.status === "in_progress"
                ? "secondary"
                : "destructive"
            }
          >
            {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
          </Badge>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <FileText className="size-4" aria-hidden /> Print Report
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white/60 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="flex items-center gap-4">
          {doctor?.image && (
            <Image
              src={doctor.image}
              alt={`Portrait of ${doctor.name}`}
              width={48}
              height={48}
              className="size-12 rounded-full object-cover object-top shadow-md ring-4 ring-blue-500/20"
            />
          )}
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
              {doctor?.name || "AI dental assistant"}
            </h2>
            {doctor?.specialist && (
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {doctor.specialist}
              </p>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2 text-right">
            <div>
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Consulted on
              </p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {formatDate(session.createdOn)}
              </p>
            </div>
            {session.endedAt && (
              <div>
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Call ended
                </p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {formatDateTime(session.endedAt)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white/60 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="flex items-center gap-2 mb-3">
          <Stethoscope className="size-4 text-blue-500 dark:text-blue-400" aria-hidden />
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            Chief Complaint
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 italic">
          "{complaint}"
        </p>
      </div>

      {report && (
        <div className="rounded-xl border border-neutral-200 bg-white/60 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
          <div className="flex items-center gap-2 mb-3">
            <CalendarDays className="size-4 text-neutral-500 dark:text-neutral-400" aria-hidden />
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
              Assessment
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={severityColor(report.severity)}>Severity: {report.severity}</Badge>
            <Badge variant="outline">Duration: {report.duration || "Not mentioned"}</Badge>
          </div>
          {report.summary && (
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {report.summary}
            </p>
          )}
        </div>
      )}

      {report?.symptoms?.length && (
        <section>
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
            Symptoms
          </h3>
          <div className="flex flex-wrap gap-2">
            {report.symptoms.map((symptom, idx) => (
              <Badge
                key={idx}
                variant="outline"
                className="text-sm text-neutral-600 dark:text-neutral-300"
              >
                {symptom}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {report?.affectedTeeth?.length && (
        <section>
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
            Affected Teeth (FDI notation)
          </h3>
          <div className="space-y-2">
            {report.affectedTeeth.map((tooth, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 p-3 rounded-lg border border-neutral-200 bg-neutral-50/50 dark:border-neutral-800/50 dark:bg-neutral-800/50">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Tooth {tooth.tooth}
                </span>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  {tooth.problems.join(", ") || "No specific problems noted"}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {(report?.medicationsMentioned?.length || report?.medicationDetails?.length) && (
        <section>
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
            Medications
          </h3>
          {report.medicationDetails?.length && (
            <div className="space-y-2">
              {report.medicationDetails.map((med, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-neutral-200 bg-neutral-50/50 dark:border-neutral-800/50 dark:bg-neutral-800/50">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {med.medication}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {med.dosage ? `Dosage: ${med.dosage}` : ""}
                    {med.timing ? ` | Timing: ${med.timing}` : ""}
                  </p>
                </div>
              ))}
            </div>
          )}
          {report.medicationsMentioned?.length && !report.medicationDetails?.length && (
            <div className="flex flex-wrap gap-2">
              {report.medicationsMentioned.map((med, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="text-sm text-neutral-600 dark:text-neutral-300"
                >
                  {med}
                </Badge>
              ))}
            </div>
          )}
        </section>
      )}

      {report?.recommendations?.length && (
        <section>
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
            Recommendations
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
            {report.recommendations.map((rec, idx) => (
              <li key={idx}>{rec}</li>
            ))}
          </ul>
        </section>
      )}

      {report?.possibleConditions?.length && (
        <section>
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
            Possible Conditions
          </h3>
          <div className="flex flex-wrap gap-2">
            {report.possibleConditions.map((cond, idx) => (
              <Badge
                key={idx}
                variant="outline"
                className="text-sm text-neutral-600 dark:text-neutral-300"
              >
                {cond}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {session.conversation?.length && (
        <section className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
            <FileText className="size-4" aria-hidden /> Conversation Transcript
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto p-3 rounded-xl border border-neutral-200 bg-neutral-50/50 dark:border-neutral-800/50 dark:bg-neutral-800/50">
            {session.conversation.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <span className="mb-0.5 text-[11px] text-neutral-500">
                  {msg.role === "user" ? "You" : doctor?.name || "Dentist"}
                </span>
                <p
                  className={`
                    max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed
                    ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-blue-500 text-white"
                        : "rounded-bl-sm border border-neutral-200 bg-white text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200"
                    }
                  `}
                >
                  {msg.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="flex items-start gap-1 text-[11px] leading-relaxed text-neutral-400">
        <span className="flex size-3 shrink-0">
          <CircleAlert className="size-3" aria-hidden />
        </span>
        General guidance only, not a medical diagnosis. In an emergency, call your local emergency number.
      </p>
    </div>
  );
};

export default ReportDetailPage;