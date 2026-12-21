// components/AppointmentPicker.tsx
// Google-Calendar-style date picker + time slots. Needs: npx shadcn@latest add calendar
"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, CalendarPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export type Appointment = {
  startsAt: Date;
  dateLabel: string; // e.g. "Tuesday 24 December 2026"
  timeLabel: string; // e.g. "10:30 AM"
};

// Edit these to match the clinic
const OPEN_HOUR = 10;
const CLOSE_HOUR = 19; // the last slot must end by 7 PM
const SLOT_MINUTES = 30;
const CLOSED_WEEKDAYS = [0]; // 0 = Sunday
const BOOK_AHEAD_DAYS = 60;
const MIN_LEAD_MINUTES = 60; // no slots starting within the next hour

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const timeFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

function buildSlots(day: Date) {
  const earliest = Date.now() + MIN_LEAD_MINUTES * 60_000;
  const slots: { startsAt: Date; label: string; disabled: boolean }[] = [];
  for (
    let m = OPEN_HOUR * 60;
    m + SLOT_MINUTES <= CLOSE_HOUR * 60;
    m += SLOT_MINUTES
  ) {
    const startsAt = new Date(
      day.getFullYear(),
      day.getMonth(),
      day.getDate(),
      Math.floor(m / 60),
      m % 60,
    );
    slots.push({
      startsAt,
      label: timeFmt.format(startsAt),
      disabled: startsAt.getTime() < earliest,
    });
  }
  return slots;
}

export function googleCalendarUrl(
  appt: Appointment,
  title: string,
  details = "",
) {
  const end = new Date(appt.startsAt.getTime() + SLOT_MINUTES * 60_000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(appt.startsAt)}/${stamp(end)}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

type PickerProps = {
  initial?: Appointment | null;
  onConfirm: (appointment: Appointment) => void;
  onClose: () => void;
};

export function AppointmentPicker({
  initial,
  onConfirm,
  onClose,
}: PickerProps) {
  const [day, setDay] = useState<Date | undefined>(
    initial ? startOfDay(initial.startsAt) : undefined,
  );
  const [slot, setSlot] = useState<Date | undefined>(initial?.startsAt);

  const today = startOfDay(new Date());
  const lastDay = addDays(today, BOOK_AHEAD_DAYS);
  const slots = useMemo(() => (day ? buildSlots(day) : []), [day]);
  const hasOpenSlot = slots.some((s) => !s.disabled);

  const confirm = () => {
    if (!slot) return;
    onConfirm({
      startsAt: slot,
      dateLabel: dateFmt.format(slot),
      timeLabel: timeFmt.format(slot),
    });
  };

  return (
    <section
      aria-label="Choose appointment date and time"
      className="relative rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 pt-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close calendar"
        className="absolute right-3 top-3 rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
      >
        <X className="size-4" aria-hidden />
      </button>

      <div className="mb-4 text-center">
        <h2 className="text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
          Choose a date and time
        </h2>
        <p className="text-sm text-neutral-500">
          The dentist will repeat your choice back to you.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-start">
        <div className="mx-auto rounded-xl border border-neutral-200 bg-white/70 dark:border-neutral-800 dark:bg-neutral-900/60">
          <Calendar
            mode="single"
            selected={day}
            onSelect={(d) => {
              setDay(d);
              setSlot(undefined);
            }}
            defaultMonth={day ?? today}
            disabled={(d) =>
              d < today || d > lastDay || CLOSED_WEEKDAYS.includes(d.getDay())
            }
          />
        </div>

        <div>
          {!day ? (
            <p className="flex min-h-32 items-center justify-center text-center text-sm text-neutral-500">
              Pick a date to see the available times.
            </p>
          ) : !hasOpenSlot ? (
            <p className="flex min-h-32 items-center justify-center text-center text-sm text-neutral-500">
              No slots left on this day. Please try another date.
            </p>
          ) : (
            <>
              <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                {dateFmt.format(day)}
              </p>
              <div
                role="group"
                aria-label="Available time slots"
                className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4"
              >
                {slots.map((s) => {
                  const selected = slot?.getTime() === s.startsAt.getTime();
                  return (
                    <button
                      key={s.label}
                      type="button"
                      disabled={s.disabled}
                      aria-pressed={selected}
                      onClick={() => setSlot(s.startsAt)}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        selected
                          ? "border-blue-500 bg-blue-500 text-white"
                          : "border-neutral-200 bg-white/70 text-slate-700 hover:border-blue-500/60 hover:text-blue-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-slate-300",
                        s.disabled &&
                          "cursor-not-allowed opacity-40 hover:border-neutral-200 hover:text-slate-700",
                      )}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-4 sm:flex-row dark:border-neutral-800">
        <p
          aria-live="polite"
          className="text-sm text-neutral-600 dark:text-neutral-400"
        >
          {slot
            ? `Selected: ${dateFmt.format(slot)} at ${timeFmt.format(slot)}`
            : "No slot selected yet"}
        </p>
        <Button onClick={confirm} disabled={!slot} className="w-full sm:w-auto">
          Confirm this slot
        </Button>
      </div>
    </section>
  );
}

/** Compact card shown after a slot has been chosen. */
export function AppointmentSummary({
  appointment,
  title,
  onChange,
}: {
  appointment: Appointment;
  title: string;
  onChange: () => void;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 sm:flex-row sm:items-center">
      <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <CalendarCheck className="size-4 shrink-0 text-blue-500" aria-hidden />
        <span>
          <span className="font-semibold">Selected slot:</span>{" "}
          {appointment.dateLabel} at {appointment.timeLabel}
        </span>
      </p>
      <div className="flex items-center gap-2">
        <Button asChild variant="outline" size="sm" className="gap-1.5">
          <a
            href={googleCalendarUrl(appointment, title)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CalendarPlus className="size-4" aria-hidden />
            Add to Google Calendar
          </a>
        </Button>
        <Button variant="ghost" size="sm" onClick={onChange}>
          Change
        </Button>
      </div>
    </div>
  );
}
