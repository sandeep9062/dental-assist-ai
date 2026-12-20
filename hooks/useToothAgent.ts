"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  findToothByDescription,
  findToothByNumber,
  TEETH_BY_ID,
  type Dentition,
  type NumberingSystem,
  type Tooth,
  type ToothSelection,
} from "@/lib/teeth";
import { PROBLEMS_BY_ID, resolveProblem } from "@/lib/dental-problems";

type AgentArgs = Record<string, unknown>;

/** Plain-text summary, used for agent context and for your own logs. */
export function summarizeSelection(selection: ToothSelection): string {
  const parts = Object.entries(selection)
    .filter(([, list]) => list.length > 0)
    .map(([id, list]) => {
      const t = TEETH_BY_ID.get(id);
      const names = list
        .map((p) => PROBLEMS_BY_ID.get(p)?.name ?? p)
        .join(", ");
      return `tooth ${id} (${t?.name ?? "unknown"}): ${names}`;
    });
  return parts.length ? parts.join("; ") : "no teeth selected yet";
}

function locate(
  args: AgentArgs,
  current: Dentition,
): { tooth?: Tooth; error?: string } {
  const dentition: Dentition =
    args.dentition === "kid" || args.dentition === "adult"
      ? args.dentition
      : current;

  if (args.fdi !== undefined && args.fdi !== null && args.fdi !== "") {
    const t = findToothByNumber(String(args.fdi), "fdi");
    return t
      ? { tooth: t }
      : { error: `"${String(args.fdi)}" is not a valid FDI tooth number` };
  }

  if (args.arch && args.side && args.tooth_type) {
    const t = findToothByDescription({
      dentition,
      arch: args.arch as "upper" | "lower",
      side: args.side as "right" | "left",
      type: String(args.tooth_type),
    });
    return t
      ? { tooth: t }
      : {
          error: `No ${dentition} tooth matches ${String(args.arch)} ${String(
            args.side,
          )} ${String(args.tooth_type)}`,
        };
  }

  return { error: "Give either fdi, or arch + side + tooth_type" };
}

/**
 * Owns the chart state and knows how to apply the agent's tool calls to it.
 * Pass the returned values straight into <ToothSelector />.
 */
export function useToothAgent() {
  const [selection, setSelectionState] = useState<ToothSelection>({});
  const [dentition, setDentition] = useState<Dentition>("adult");
  const [numbering, setNumbering] = useState<NumberingSystem>("fdi");
  const [highlight, setHighlight] = useState<string[]>([]);
  const [activeTooth, setActiveTooth] = useState<string | null>(null);
  // The chart stays hidden until the agent (or the patient) opens it
  const [chartOpen, setChartOpen] = useState(false);

  // Refs so several tool calls in the same tick see each other's changes.
  const selectionRef = useRef(selection);
  const dentitionRef = useRef(dentition);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setSelection = useCallback((next: ToothSelection) => {
    selectionRef.current = next;
    setSelectionState(next);
  }, []);

  const changeDentition = useCallback((d: Dentition) => {
    dentitionRef.current = d;
    setDentition(d);
  }, []);

  const flash = useCallback((ids: string[]) => {
    setHighlight(ids);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setHighlight([]), 4000);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  /** Close the chart shortly after a tooth is recorded (time to see it). */
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setChartOpen(false);
      setActiveTooth(null);
    }, 2500);
  }, []);

  /**
   * Run one agent tool call against the UI.
   * Returns a short status line to feed back to the agent, or null if the
   * tool name isn't one of ours.
   */
  const applyAgentAction = useCallback(
    (name: string, args: AgentArgs): string | null => {
      switch (name) {
        case "show_tooth_chart": {
          if (args.dentition === "kid" || args.dentition === "adult") {
            changeDentition(args.dentition);
          }
          if (closeTimer.current) clearTimeout(closeTimer.current);
          setChartOpen(true);
          return "The tooth chart is now visible on the patient's screen. Ask them to tap the tooth that hurts, then wait for their tap.";
        }

        case "select_tooth": {
          const { tooth, error } = locate(args, dentitionRef.current);
          if (!tooth) return `Could not select tooth: ${error}.`;

          // Recording a tooth never opens the chart by itself. Only
          // show_tooth_chart does that, when the agent needs the patient
          // to point at a tooth.
          changeDentition(tooth.dentition);
          flash([tooth.id]);

          const raw = Array.isArray(args.problems) ? args.problems : [];
          const found = raw
            .map((p) => resolveProblem(String(p)))
            .filter((p): p is NonNullable<typeof p> => !!p);
          const unknown = raw.filter((p) => !resolveProblem(String(p)));

          let next = selectionRef.current;
          if (found.length) {
            const merged = Array.from(
              new Set([...(next[tooth.id] ?? []), ...found.map((p) => p.id)]),
            );
            next = { ...next, [tooth.id]: merged };
            setSelection(next);
            // Tooth recorded: the chart has done its job, so tidy it away.
            scheduleClose();
          } else {
            setActiveTooth(tooth.id);
          }

          return (
            `Showing tooth ${tooth.id} (${tooth.name})` +
            (found.length
              ? ` and marked: ${found.map((p) => p.name).join(", ")}.`
              : ".") +
            (unknown.length
              ? ` Unknown problem ids ignored: ${unknown.join(", ")}.`
              : "") +
            ` Current selection: ${summarizeSelection(next)}.`
          );
        }

        case "clear_tooth": {
          const { tooth, error } = locate(args, dentitionRef.current);
          if (!tooth) return `Could not clear tooth: ${error}.`;
          const next = { ...selectionRef.current };
          delete next[tooth.id];
          setSelection(next);
          flash([tooth.id]);
          return `Cleared tooth ${tooth.id} (${tooth.name}). Current selection: ${summarizeSelection(next)}.`;
        }

        case "hide_tooth_chart": {
          if (closeTimer.current) clearTimeout(closeTimer.current);
          setChartOpen(false);
          setActiveTooth(null);
          return "The tooth chart is now hidden.";
        }

        case "set_dentition": {
          const d = args.dentition === "kid" ? "kid" : "adult";
          changeDentition(d);
          setActiveTooth(null);
          return `Chart switched to ${d === "kid" ? "baby" : "adult"} teeth.`;
        }

        default:
          return null;
      }
    },
    [changeDentition, flash, scheduleClose, setSelection],
  );

  return {
    // pass these to <ToothSelector />
    selection,
    setSelection,
    dentition,
    setDentition: changeDentition,
    numbering,
    setNumbering,
    highlight,
    activeTooth,
    setActiveTooth,
    chartOpen,
    setChartOpen,
    // agent side
    applyAgentAction,
    summary: summarizeSelection(selection),
  };
}

export type ToothAgent = ReturnType<typeof useToothAgent>;
