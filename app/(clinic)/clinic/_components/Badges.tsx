import React from "react";
import { cn } from "@/lib/utils";
import type { AppointmentStatus, Outcome, Urgency } from "../_data/mock";

const base =
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap";

const URGENCY: Record<Urgency, { label: string; cls: string }> = {
  emergency: {
    label: "Emergency",
    cls: "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300",
  },
  soon: {
    label: "Soon",
    cls: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",
  },
  routine: {
    label: "Routine",
    cls: "border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400",
  },
};

const STATUS: Record<AppointmentStatus, { label: string; cls: string }> = {
  confirmed: {
    label: "Confirmed",
    cls: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  pending: {
    label: "Pending",
    cls: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",
  },
  completed: {
    label: "Completed",
    cls: "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-950/40 dark:text-green-300",
  },
  cancelled: {
    label: "Cancelled",
    cls: "border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-500",
  },
};

const OUTCOME: Record<Outcome, { label: string; cls: string }> = {
  booked: {
    label: "Booked",
    cls: "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-950/40 dark:text-green-300",
  },
  not_booked: {
    label: "Not booked",
    cls: "border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400",
  },
  handoff: {
    label: "Needs callback",
    cls: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
};

export const UrgencyBadge = ({ value }: { value: Urgency }) => (
  <span className={cn(base, URGENCY[value].cls)}>{URGENCY[value].label}</span>
);

export const StatusBadge = ({ value }: { value: AppointmentStatus }) => (
  <span className={cn(base, STATUS[value].cls)}>{STATUS[value].label}</span>
);

export const OutcomeBadge = ({ value }: { value: Outcome }) => (
  <span className={cn(base, OUTCOME[value].cls)}>{OUTCOME[value].label}</span>
);
