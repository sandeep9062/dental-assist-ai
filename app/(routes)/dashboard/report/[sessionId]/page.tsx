"use client";

import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  Activity,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  ClipboardList,
  Clock,
  Copy,
  FileText,
  Hash,
  MessageSquare,
  Pill,
  Printer,
  ShieldAlert,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { TEETH_BY_ID } from "@/lib/teeth";
import { PROBLEMS_BY_ID } from "@/lib/dental-problems";

/** Shown in the report header. Change to your product name. */
const BRAND = "PearlDesk";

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

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const formatDate = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value?: string | null) => {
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

const SEVERITY = {
  mild: {
    label: "Mild",
    text: "text-green-700 dark:text-green-400",
    bg: "bg-green-50 dark:bg-green-900/20",
    border: "border-green-200 dark:border-green-800",
    dot: "bg-green-500",
  },
  moderate: {
    label: "Moderate",
    text: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-200 dark:border-amber-800",
    dot: "bg-amber-500",
  },
  severe: {
    label: "Severe",
    text: "text-red-700 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-200 dark:border-red-800",
    dot: "bg-red-500",
  },
} as const;

const NEUTRAL_SEVERITY = {
  label: "Not assessed",
  text: "text-neutral-600 dark:text-neutral-400",
  bg: "bg-neutral-50 dark:bg-neutral-800",
  border: "border-neutral-200 dark:border-neutral-700",
  dot: "bg-neutral-400",
};

function getSeverity(value?: string) {
  const key = value?.toLowerCase().trim() as keyof typeof SEVERITY | undefined;
  if (key && key in SEVERITY) return { ...SEVERITY[key], known: true };
  return {
    ...NEUTRAL_SEVERITY,
    label: value || NEUTRAL_SEVERITY.label,
    known: false,
  };
}

function statusStyle(status?: string) {
  switch (status) {
    case "completed":
      return "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400";
    case "in_progress":
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400";
    default:
      return "border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400";
  }
}

function statusLabel(status?: string) {
  if (!status) return "Unknown";
  const text = status.replace(/_/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const problemName = (p: string) => PROBLEMS_BY_ID.get(p)?.name ?? p;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="break-inside-avoid">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
        <Icon className="size-4 text-blue-500" aria-hidden />
        {title}
      </h3>
      {children}
    </section>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
          {label}
        </p>
        <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function Fact({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 bg-neutral-50/60 p-4 dark:border-neutral-800 dark:bg-neutral-800/40",
        className,
      )}
    >
      <p className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
        {label}
      </p>
      <div className="mt-1.5 text-base font-semibold text-slate-700 dark:text-slate-200">
        {children}
      </div>
    </div>
  );
}

function ReportSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-4xl animate-pulse space-y-6"
      aria-busy="true"
      aria-label="Loading report"
    >
      <div className="h-6 w-40 rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="space-y-6 rounded-2xl border border-neutral-200 p-8 dark:border-neutral-800">
        <div className="h-8 w-64 rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-10 rounded bg-neutral-100 dark:bg-neutral-800/60"
            />
          ))}
        </div>
        <div className="h-24 rounded-xl bg-neutral-100 dark:bg-neutral-800/60" />
        <div className="h-40 rounded-xl bg-neutral-100 dark:bg-neutral-800/60" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const ReportDetailPage = () => {
  const pathname = usePathname();
  const [session, setSession] = useState<SessionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const match = pathname?.match(/\/dashboard\/report\/([^/]+)/);
    const sessionId = match ? decodeURIComponent(match[1]) : null;

    if (!sessionId) {
      setError(true);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(false);

    axios
      .get(`/api/session-chat?sessionId=${encodeURIComponent(sessionId)}`, {
        withCredentials: true,
        signal: controller.signal,
      })
      .then((response) => setSession(response.data))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error("Failed to fetch session:", err);
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [pathname]);

  if (loading) return <ReportSkeleton />;

  if (error || !session) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
          <CircleAlert className="size-8 text-red-500" aria-hidden />
        </div>
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          Report not found
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          We could not load this consultation report.
        </p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/dashboard">
            <ArrowLeft className="size-4" aria-hidden /> Back to dashboard
          </Link>
        </Button>
      </div>
    );
  }

  const report = session.report;
  const doctor = session.selectedDoctor;
  const complaint = report?.chiefComplaint || session.notes || "";
  const severity = getSeverity(report?.severity);

  const symptoms = report?.symptoms ?? [];
  const teeth = report?.affectedTeeth ?? [];
  const medDetails = report?.medicationDetails ?? [];
  const medNames = report?.medicationsMentioned ?? [];
  const recommendations = report?.recommendations ?? [];
  const conditions = report?.possibleConditions ?? [];
  const conversation = session.conversation ?? [];

  const copySummary = async () => {
    const lines = [
      `${BRAND} consultation report`,
      `Date: ${formatDate(session.createdOn)}`,
      doctor?.name ? `Doctor: ${doctor.name} (AI)` : "",
      complaint ? `Chief complaint: ${complaint}` : "",
      report?.severity ? `Severity: ${report.severity}` : "",
      report?.duration ? `Duration: ${report.duration}` : "",
      report?.summary ? `\nSummary: ${report.summary}` : "",
      teeth.length
        ? `\nAffected teeth:\n${teeth
            .map(
              (t) =>
                `- Tooth ${t.tooth}: ${(t.problems ?? []).map(problemName).join(", ") || "no specific problems noted"}`,
            )
            .join("\n")}`
        : "",
      recommendations.length
        ? `\nRecommendations:\n${recommendations.map((r) => `- ${r}`).join("\n")}`
        : "",
      "\nGeneral guidance only, not a medical diagnosis.",
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      toast.success("Summary copied to clipboard");
    } catch {
      toast.error("Could not copy the summary");
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 print:max-w-none print:space-y-3">
      {/* Toolbar (not printed) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to consultations
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={copySummary}
            className="gap-2"
          >
            <Copy className="size-4" aria-hidden /> Copy summary
          </Button>
          <Button size="sm" onClick={() => window.print()} className="gap-2">
            <Printer className="size-4" aria-hidden /> Print / Save PDF
          </Button>
        </div>
      </div>

      {/* The report itself */}
      <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900 print:rounded-none print:border-0 print:shadow-none">
        <div aria-hidden />

        {/* Header */}
        <header className="border-b border-neutral-200 px-6 py-6 sm:px-8 dark:border-neutral-800">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="size-11 rounded-full bg-gradient-to-br from-white via-[#F07832]/10 to-[#F07832] shadow-sm ring-1 ring-[#F07832]/30" />
              <div>
                <p className="text-[16px] font-bold tracking-tight text-slate-700 dark:text-slate-200">
                  {BRAND}
                </p>
                <h1 className="text-[22px] font-bold tracking-tight text-slate-800 dark:text-slate-100">
                  Consultation Report
                </h1>
              </div>
            </div>
            <Badge
              variant="outline"
              className={cn(
                "px-3 py-1 text-xs font-semibold",
                statusStyle(session.status),
              )}
            >
              {statusLabel(session.status)}
            </Badge>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Meta icon={User} label="Patient" value={report?.user} />
            <Meta
              icon={Stethoscope}
              label="Consulted with"
              value={doctor?.name + " (AI)" || "AI dental assistant"}
            />
            <Meta
              icon={CalendarDays}
              label="Consulted on"
              value={formatDateTime(session.createdOn)}
            />
            <Meta
              icon={Clock}
              label="Call ended"
              value={formatDateTime(session.endedAt)}
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-500">
            {doctor?.image && (
              <span className="inline-flex items-center gap-2">
                <Image
                  src={doctor.image}
                  alt={`Portrait of ${doctor.name}`}
                  width={24}
                  height={24}
                  className="size-6 rounded-full object-cover object-top ring-2 ring-blue-500/20"
                />
                {doctor.specialist}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Hash className="size-3.5" aria-hidden />
              Session {session.sessionId}
            </span>
          </div>
        </header>

        <div className="space-y-8 px-6 py-7 sm:px-8">
          {!report && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>
                The detailed report isn&apos;t ready for this consultation yet.
                {session.status === "in_progress"
                  ? " The call may still be in progress."
                  : " Please check back in a moment."}
              </p>
            </div>
          )}

          {/* Key facts */}
          {report && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Fact
                label="Severity"
                className={cn(severity.bg, severity.border)}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-2",
                    severity.text,
                  )}
                >
                  <span className={cn("size-2.5 rounded-full", severity.dot)} />
                  {severity.label}
                </span>
              </Fact>
              <Fact label="Duration">{report.duration || "Not mentioned"}</Fact>
              <Fact label="Teeth affected">{teeth.length}</Fact>
              <Fact label="Symptoms noted">{symptoms.length}</Fact>
            </div>
          )}

          {report?.severity?.toLowerCase() === "severe" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300"
            >
              <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>
                This was marked as severe. Please see a dentist soon. If you
                have facial swelling, fever or trouble breathing or swallowing,
                get urgent care right away.
              </p>
            </div>
          )}

          {/* Chief complaint */}
          <Section icon={Stethoscope} title="Chief complaint">
            <blockquote className="rounded-r-xl border-l-4 border-blue-500 bg-blue-500/5 px-5 py-4 text-sm leading-relaxed text-slate-700 italic dark:text-slate-300">
              {complaint ? (
                <>&ldquo;{complaint}&rdquo;</>
              ) : (
                <span className="not-italic text-neutral-500">
                  No details available
                </span>
              )}
            </blockquote>
          </Section>

          {/* Summary */}
          {report?.summary && (
            <Section icon={ClipboardList} title="Summary">
              <p className="text-sm leading-7 text-neutral-700 dark:text-neutral-300">
                {report.summary}
              </p>
            </Section>
          )}

          {/* Affected teeth */}
          {teeth.length > 0 && (
            <Section icon={Activity} title="Affected teeth (FDI notation)">
              <div className="grid gap-3 sm:grid-cols-2">
                {teeth.map((t, idx) => {
                  const id = String(t.tooth).replace(/\D/g, "");
                  const info = TEETH_BY_ID.get(id);
                  const problems = t.problems ?? [];
                  return (
                    <div
                      key={`${t.tooth}-${idx}`}
                      className="flex gap-4 rounded-xl border border-neutral-200 p-4 break-inside-avoid dark:border-neutral-800"
                    >
                      <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300">
                        <span className="text-[9px] font-semibold tracking-wider uppercase">
                          Tooth
                        </span>
                        <span className="text-xl leading-none font-bold">
                          {id || t.tooth}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {info?.name ?? `Tooth ${t.tooth}`}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {problems.length ? (
                            problems.map((p) => (
                              <span
                                key={p}
                                className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-500/20 dark:text-amber-200"
                              >
                                {problemName(p)}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-neutral-500">
                              No specific problems noted
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Section>
          )}

          {/* Symptoms */}
          {symptoms.length > 0 && (
            <Section icon={Activity} title="Symptoms">
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="px-3 py-1 text-sm font-normal text-neutral-700 dark:text-neutral-300"
                  >
                    {symptom}
                  </Badge>
                ))}
              </div>
            </Section>
          )}

          {/* Medications */}
          {(medDetails.length > 0 || medNames.length > 0) && (
            <Section icon={Pill} title="Medications mentioned">
              {medDetails.length > 0 ? (
                <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-neutral-50 text-[11px] tracking-wider text-neutral-500 uppercase dark:bg-neutral-800/60">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">
                          Medication
                        </th>
                        <th className="px-4 py-2.5 font-semibold">Dosage</th>
                        <th className="px-4 py-2.5 font-semibold">Timing</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      {medDetails.map((med, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                            {med.medication}
                          </td>
                          <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                            {med.dosage || "—"}
                          </td>
                          <td className="px-4 py-3 text-neutral-600 dark:text-neutral-400">
                            {med.timing || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {medNames.map((med, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="px-3 py-1 text-sm font-normal text-neutral-700 dark:text-neutral-300"
                    >
                      {med}
                    </Badge>
                  ))}
                </div>
              )}
            </Section>
          )}

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <Section icon={CheckCircle2} title="Recommendations">
              <ul className="space-y-2.5">
                {recommendations.map((rec, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-green-600"
                      aria-hidden
                    />
                    {rec}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Possible conditions */}
          {conditions.length > 0 && (
            <Section
              icon={FileText}
              title="Possible conditions to discuss with a dentist"
            >
              <div className="flex flex-wrap gap-2">
                {conditions.map((cond, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="px-3 py-1 text-sm font-normal text-neutral-700 dark:text-neutral-300"
                  >
                    {cond}
                  </Badge>
                ))}
              </div>
              <p className="mt-2 text-xs text-neutral-500">
                These are possibilities based on what was described, not a
                diagnosis. Only a dentist can confirm after an examination.
              </p>
            </Section>
          )}
        </div>

        {/* Footer */}
        <footer className="border-t border-neutral-200 bg-neutral-50/70 px-6 py-4 sm:px-8 dark:border-neutral-800 dark:bg-neutral-950/40">
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-neutral-500">
            <CircleAlert className="mt-0.5 size-3 shrink-0" aria-hidden />
            General guidance only, not a medical diagnosis. In an emergency,
            call your local emergency number.
            {report?.timestamp && formatDateTime(report.timestamp) && (
              <span className="ml-auto shrink-0 pl-4">
                Generated {formatDateTime(report.timestamp)}
              </span>
            )}
          </p>
        </footer>
      </article>

      {/* Transcript (collapsed, not printed) */}
      {conversation.length > 0 && (
        <details className="group rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900 print:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <MessageSquare className="size-4 text-blue-500" aria-hidden />
              Conversation transcript
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-500 dark:bg-neutral-800">
                {conversation.length} messages
              </span>
            </span>
            <ChevronDown
              className="size-4 text-neutral-400 transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="max-h-[28rem] space-y-3 overflow-y-auto border-t border-neutral-200 p-5 dark:border-neutral-800">
            {conversation.map((msg, idx) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={idx}
                  className={cn(
                    "flex flex-col",
                    isUser ? "items-end" : "items-start",
                  )}
                >
                  <span className="mb-0.5 text-[11px] text-neutral-500">
                    {isUser ? "You" : doctor?.name || "Dentist"}
                  </span>
                  <p
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                      isUser
                        ? "rounded-br-sm bg-blue-500 text-white"
                        : "rounded-bl-sm border border-neutral-200 bg-white text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200",
                    )}
                  >
                    {msg.text}
                  </p>
                </div>
              );
            })}
          </div>
        </details>
      )}
    </div>
  );
};

export default ReportDetailPage;
