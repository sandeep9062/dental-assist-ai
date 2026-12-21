// hooks/useBookingAgent.ts
"use client";

import { useCallback, useEffect, useState } from "react";
import { normalizePhone } from "@/lib/vapi-booking-tools";
import type { Appointment } from "@/components/AppointmentPicker";

type BookingVapi = {
  on: (event: string, cb: (...args: any[]) => void) => unknown;
  off?: (event: string, cb: (...args: any[]) => void) => unknown;
  send?: (message: unknown) => void;
};

export type ContactDetails = {
  phone: string;
  locality: string;
  source: "typed" | "voice";
};

type ToolCall = { name: string; args: Record<string, unknown> };

function parseArgs(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return typeof raw === "object" ? (raw as Record<string, unknown>) : {};
}

// Vapi sends tool calls in a couple of shapes, so read both
function extractToolCalls(message: any): ToolCall[] {
  const list: any[] =
    message.toolCallList ??
    message.toolWithToolCallList?.map((t: any) => t.toolCall ?? t) ??
    [];
  return list
    .map((c) => ({
      name: c?.name ?? c?.function?.name,
      args: parseArgs(c?.arguments ?? c?.function?.arguments),
    }))
    .filter((c): c is ToolCall => typeof c.name === "string");
}

export function useBookingAgent(vapi: BookingVapi | null) {
  const [contactOpen, setContactOpen] = useState(false);
  const [contact, setContact] = useState<ContactDetails | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  // Tell the agent something happened in the UI and let it speak about it
  const sendContext = useCallback(
    (content: string, speak = true) => {
      try {
        vapi?.send?.({
          type: "add-message",
          message: { role: "system", content },
          triggerResponseEnabled: speak,
        });
      } catch (err) {
        console.warn("Could not send context to the agent:", err);
      }
    },
    [vapi],
  );

  // Listen for the agent's booking tools (the tooth chart bridge ignores these)
  useEffect(() => {
    if (!vapi) return;

    const onMessage = (message: any) => {
      if (message?.type !== "tool-calls") return;

      for (const call of extractToolCalls(message)) {
        switch (call.name) {
          case "show_contact_inputs":
            setContactOpen(true);
            break;
          case "save_contact_details": {
            const phone = normalizePhone(String(call.args.phone ?? ""));
            const locality = String(call.args.locality ?? "").trim();
            if (phone || locality) {
              setContact({ phone, locality, source: "voice" });
              setContactOpen(false);
            }
            break;
          }
          case "show_booking_calendar":
            setCalendarOpen(true);
            break;
        }
      }
    };

    vapi.on("message", onMessage);
    return () => {
      vapi.off?.("message", onMessage);
    };
  }, [vapi]);

  const submitContact = useCallback(
    (phone: string, locality: string) => {
      const clean = normalizePhone(phone);
      const place = locality.trim();
      setContact({ phone: clean, locality: place, source: "typed" });
      setContactOpen(false);
      sendContext(
        `[UI] The patient typed their details. Phone number: ${clean
          .split("")
          .join(
            " ",
          )}. Locality: ${place}. Read both back briefly to confirm, then continue.`,
      );
    },
    [sendContext],
  );

  const confirmAppointment = useCallback(
    (appt: Appointment) => {
      setAppointment(appt);
      setCalendarOpen(false);
      sendContext(
        `[UI] The patient selected an appointment on ${appt.dateLabel} at ${appt.timeLabel}. Tell them this exact date and time, say it has been noted, and ask if they need anything else. Do not say the clinic has confirmed it.`,
      );
    },
    [sendContext],
  );

  return {
    contactOpen,
    contact,
    calendarOpen,
    appointment,
    openContact: () => setContactOpen(true),
    closeContact: () => setContactOpen(false),
    openCalendar: () => setCalendarOpen(true),
    closeCalendar: () => setCalendarOpen(false),
    submitContact,
    confirmAppointment,
  };
}
