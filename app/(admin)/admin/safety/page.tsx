import { Info } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PageHeader from "../_components/PageHeader";
import Pill, { type Tone } from "../_components/Pill";
import { db } from "@/config/db";
import { flagsTable, SessionChatTable, usersTable } from "@/config/schema";
import { desc, eq } from "drizzle-orm";
import { verifyToken } from "@/lib/auth";

export const metadata = { title: "AI safety" };

type FlagReason =
  | "Emergency symptoms"
  | "Possible diagnosis given"
  | "Patient asked for a human"
  | "Low confidence answer";

const REASON_TONE: Record<FlagReason, Tone> = {
  "Emergency symptoms": "red",
  "Possible diagnosis given": "red",
  "Patient asked for a human": "blue",
  "Low confidence answer": "amber",
};

const DB_REASON_TO_LABEL: Record<string, FlagReason> = {
  emergency_symptoms: "Emergency symptoms",
  possible_diagnosis_given: "Possible diagnosis given",
  asked_for_human: "Patient asked for a human",
  low_confidence: "Low confidence answer",
};

interface SafetyFlag {
  id: number;
  patient: string;
  reason: FlagReason;
  excerpt: string;
  when: string;
  status: "open" | "reviewed";
}

/** Server-only admin gate: verifies the JWT cookie and that the role is admin. */
async function getAdminUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;
  const user = verifyToken(token);
  if (!user || user.role !== "admin") return null;
  return user;
}

/** Fetch safety flags from the database, newest first. */
async function fetchFlags(): Promise<SafetyFlag[]> {
  const rows = await db
    .select({
      id: flagsTable.id,
      reason: flagsTable.reason,
      excerpt: flagsTable.excerpt,
      createdAt: flagsTable.createdAt,
      reviewedAt: flagsTable.reviewedAt,
      patient: usersTable.name,
    })
    .from(flagsTable)
    .innerJoin(SessionChatTable, eq(flagsTable.chatSessionId, SessionChatTable.id))
    .innerJoin(usersTable, eq(SessionChatTable.userId, usersTable.id))
    .orderBy(desc(flagsTable.createdAt));

  return rows.map((row) => ({
    id: row.id,
    patient: row.patient ?? "Unknown patient",
    reason: DB_REASON_TO_LABEL[row.reason] ?? "Low confidence answer",
    excerpt: row.excerpt ?? "",
    when: relativeTime(row.createdAt ?? new Date()),
    status: row.reviewedAt === null ? "open" : "reviewed",
  }));
}

/** Human-friendly relative timestamp, mirroring the sample-data wording. */
function relativeTime(value: Date | string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const SafetyPage = async () => {
  const admin = await getAdminUser();
  if (!admin) {
    redirect("/auth/sign-in");
  }

  let flags: SafetyFlag[] = [];
  try {
    flags = await fetchFlags();
  } catch (error) {
    console.error("Error loading safety flags:", error);
    flags = [];
  }

  const open = flags.filter((f) => f.status === "open");
  const reviewed = flags.filter((f) => f.status === "reviewed");

  const Section = ({
    title,
    items,
  }: {
    title: string;
    items: SafetyFlag[];
  }) => (
    <section aria-label={title} className="space-y-3">
      <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
        {title}{" "}
        <span className="text-sm font-normal text-neutral-500">
          ({items.length})
        </span>
      </h2>
      <ul className="space-y-3">
        {items.map((f) => (
          <li key={f.id}>
            <article className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {f.patient}
                  </h3>
                  <Pill tone={REASON_TONE[f.reason]}>{f.reason}</Pill>
                </div>
                <span className="text-xs text-neutral-500">{f.when}</span>
              </div>
              <p className="mt-3 border-l-2 border-blue-500/40 pl-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {f.excerpt}
              </p>
            </article>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-2xl border border-dashed border-neutral-300 py-10 text-center text-sm text-neutral-500 dark:border-neutral-700">
            Nothing here.
          </li>
        )}
      </ul>
    </section>
  );

  return (
    <>
      <PageHeader
        title="AI safety"
        description="Conversations the system flagged for a human to review. Check emergencies first."
      />

      <Section title="Needs review" items={open} />
      <Section title="Reviewed" items={reviewed} />

      <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span>
          Flags come from automated checks and can be wrong in both directions.
          Review regularly and use findings to improve the assistant&apos;s
          prompts.
        </span>
      </p>
    </>
  );
};

export default SafetyPage;
