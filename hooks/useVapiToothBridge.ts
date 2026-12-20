"use client";

import { useCallback, useEffect, useRef } from "react";

import type { ToothSelectionChange } from "@/components/ToothSelector";
import type { ToothSelection } from "@/lib/teeth";
import { TEETH_BY_ID } from "@/lib/teeth";
import { PROBLEMS_BY_ID } from "@/lib/dental-problems";
import { summarizeSelection, type ToothAgent } from "@/hooks/useToothAgent";

/** The small part of the @vapi-ai/web client that we use. */
export interface VapiLike {
  on(event: "message", cb: (message: any) => void): unknown; // eslint-disable-line @typescript-eslint/no-explicit-any
  off?(event: "message", cb: (message: any) => void): unknown; // eslint-disable-line @typescript-eslint/no-explicit-any
  removeListener?(event: "message", cb: (message: any) => void): unknown; // eslint-disable-line @typescript-eslint/no-explicit-any
  send(message: unknown): unknown;
}

interface Options {
  /**
   * When the patient taps the chart, should the agent react out loud?
   * Taps are batched for 1.5s so it speaks once, after they stop tapping.
   */
  respondToTaps?: boolean;
}

const TAP_DEBOUNCE_MS = 1000;

function parseArgs(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return raw as Record<string, unknown>;
}

/**
 * Connects the Vapi call to the tooth chart, both ways:
 *  - agent -> UI: listens for client-side `tool-calls` and applies them
 *  - UI -> agent: tells the agent what the patient tapped (as a system message)
 *
 * Start your call with `clientMessages: ["tool-calls"]`, otherwise the
 * browser never receives the tool calls.
 */
export function useVapiToothBridge(
  vapi: VapiLike | null | undefined,
  agent: ToothAgent,
  { respondToTaps = true }: Options = {},
) {
  const applyRef = useRef(agent.applyAgentAction);
  applyRef.current = agent.applyAgentAction;

  const sendContext = useCallback(
    (content: string, respond: boolean) => {
      if (!vapi) return;
      vapi.send({
        type: "add-message",
        message: { role: "system", content },
        // If your SDK version ignores this flag, the agent may speak after
        // every context message. See notes in the setup instructions.
        triggerResponseEnabled: respond,
      });
    },
    [vapi],
  );

  /* Agent -> UI */
  useEffect(() => {
    if (!vapi) return;

    const handler = (message: any) => {
      // eslint-disable-line @typescript-eslint/no-explicit-any
      if (message?.type !== "tool-calls") return;

      const calls: any[] = // eslint-disable-line @typescript-eslint/no-explicit-any
        message.toolCallList ??
        message.toolCalls ??
        message.toolWithToolCallList?.map((x: any) => x.toolCall) ?? // eslint-disable-line @typescript-eslint/no-explicit-any
        [];

      const results: string[] = [];
      for (const call of calls) {
        const name: string | undefined = call?.function?.name ?? call?.name;
        const args = parseArgs(call?.function?.arguments ?? call?.arguments);
        if (!name) continue;
        const result = applyRef.current(name, args);
        if (result) results.push(result);
      }

      // Client-side tools can't return a result to the model, so report the
      // outcome as context. No response needed: the agent is mid-turn.
      if (results.length) sendContext(`[UI] ${results.join(" ")}`, false);
    };

    vapi.on("message", handler);
    return () => {
      (vapi.off ?? vapi.removeListener)?.call(vapi, "message", handler);
    };
  }, [vapi, sendContext]);

  /* UI -> agent */
  const pending = useRef<string[]>([]);
  const latest = useRef<ToothSelection>({});
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (tapTimer.current) clearTimeout(tapTimer.current);
    },
    [],
  );

  /** Queue one line for the agent; all lines go out together after a pause. */
  const queueLine = useCallback(
    (line: string) => {
      pending.current.push(line);
      if (tapTimer.current) clearTimeout(tapTimer.current);
      tapTimer.current = setTimeout(() => {
        const lines = pending.current.splice(0);
        if (!lines.length) return;
        sendContext(
          `[UI] ${lines.join(" ")} Current selection: ${summarizeSelection(
            latest.current,
          )}.`,
          respondToTaps,
        );
      }, TAP_DEBOUNCE_MS);
    },
    [sendContext, respondToTaps],
  );

  /** Pass this as <ToothSelector onChange={...} />. */
  const handleChange = useCallback(
    (next: ToothSelection, change?: ToothSelectionChange) => {
      agent.setSelection(next);
      latest.current = next;
      if (!vapi) return;

      if (change) {
        const tooth = TEETH_BY_ID.get(change.toothId);
        const problem = PROBLEMS_BY_ID.get(change.problemId);
        queueLine(
          `Patient ${change.selected ? "added" : "removed"} "${
            problem?.name ?? change.problemId
          }" on tooth ${change.toothId} (${tooth?.name ?? "unknown"}).`,
        );
      } else {
        queueLine("Patient cleared some teeth on the chart.");
      }
    },
    [agent, vapi, queueLine],
  );

  /**
   * Pass this as <ToothSelector onActiveToothChange={...} />.
   * Fires when the PATIENT taps a tooth (not when the agent selects one).
   */
  const handleActiveToothChange = useCallback(
    (id: string | null) => {
      agent.setActiveTooth(id);
      if (!id || !vapi) return;
      const tooth = TEETH_BY_ID.get(id);
      queueLine(
        `Patient tapped tooth ${id} (${tooth?.name ?? "unknown"}) on the chart. Use fdi "${id}" when you call select_tooth for it.`,
      );
    },
    [agent, vapi, queueLine],
  );

  return { handleChange, handleActiveToothChange, sendContext };
}
