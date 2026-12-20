import { ADULT_TYPES } from "@/lib/teeth";
import { DENTAL_PROBLEMS } from "@/lib/dental-problems";

/**
 * Client-side Vapi tools (no server URL, so they run in the browser).
 * Put this array in `model.tools` when you call vapi.start(...), and start the
 * call with `clientMessages: ["tool-calls"]`.
 *
 * `async: true` because client tools cannot return a result to the model;
 * without it the call can wait forever for one. Check the tool settings in
 * your Vapi dashboard match.
 */

const locator = {
  fdi: {
    type: "string",
    description:
      "FDI two-digit tooth number, e.g. 14 = upper right first premolar, 36 = lower left first molar. Baby teeth use 51-85. Only use this if you are sure; otherwise use arch + side + tooth_type.",
  },
  arch: { type: "string", enum: ["upper", "lower"] },
  side: {
    type: "string",
    enum: ["right", "left"],
    description: "The PATIENT's right or left side.",
  },
  tooth_type: {
    type: "string",
    enum: ADULT_TYPES,
    description: "Which tooth, counting from the front of the mouth.",
  },
  dentition: {
    type: "string",
    enum: ["adult", "kid"],
    description: "Adult or baby teeth. Defaults to what the chart shows.",
  },
} as const;

export const TOOTH_TOOLS = [
  {
    type: "function",
    async: true,
    function: {
      name: "show_tooth_chart",
      description:
        "Open the tooth chart so the patient can tap the tooth that hurts. Call it ONLY when the patient has a problem with a specific tooth and you do not yet know which one. Do not call it if they already named the tooth, if the chart is already open, for gum, jaw or general mouth questions, or just to look at the chart. After calling it, ask them to tap the tooth and wait.",
      parameters: {
        type: "object",
        properties: { dentition: locator.dentition },
        required: [],
      },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "select_tooth",
      description:
        "Record a tooth and the problems the patient described for it. Does NOT open the chart (the chart closes by itself after a tooth is recorded). Call it once you know which tooth and what the problem is.",
      parameters: {
        type: "object",
        properties: {
          ...locator,
          problems: {
            type: "array",
            items: { type: "string", enum: DENTAL_PROBLEMS.map((p) => p.id) },
            description:
              "Problems the patient described for this tooth. Omit to just point at the tooth.",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "hide_tooth_chart",
      description:
        "Close the tooth chart. Use it when the patient has picked the tooth and you are done with the chart.",
      parameters: { type: "object", properties: {}, required: [] },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "clear_tooth",
      description: "Remove all marked problems from one tooth.",
      parameters: { type: "object", properties: locator, required: [] },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "set_dentition",
      description:
        "Switch the chart between adult teeth and baby teeth, e.g. when the patient is a child.",
      parameters: {
        type: "object",
        properties: { dentition: locator.dentition },
        required: ["dentition"],
      },
    },
  },
];

/** Add this to your assistant's system prompt. */
export const TOOTH_AGENT_PROMPT = `
# Tooth chart
The patient has a tooth chart on their screen. It is hidden by default. Open it only when you need the patient to point at a tooth.

Open it (show_tooth_chart) ONLY when ALL of these are true:
- the patient reports pain or a problem with a specific tooth, and
- you do not yet know which tooth, and
- the chart is not already open.

Do NOT open it:
- when the patient already named the tooth clearly ("upper left back tooth"). Just call select_tooth.
- for gum, jaw, bad breath, dry mouth or other general questions.
- to "show" the chart, or after you already have the tooth.

Flow:
1. Call show_tooth_chart, then say ONE short sentence: "I've opened a tooth chart on your screen. Please tap the tooth that's bothering you." Then stop talking and wait.
2. When a message starting with [UI] says the patient tapped a tooth, say which one in plain words ("You selected your upper left first molar."). Continue normally: how long it has hurt, what the pain feels like, what triggers it. Do not ask them to select it again.
3. Once you know the problem, call select_tooth with that tooth (use the fdi number from the [UI] message) and the matching problems. The chart then closes by itself. If it is still open when you are done, call hide_tooth_chart.
4. If more than one tooth is involved, repeat for each.

Rules:
- "Right" and "left" always mean the PATIENT's right and left.
- If you cannot tell which tooth they mean, ask one short question first. Open the chart only if that does not help.
- Messages starting with [UI] are what actually happened on screen. Trust them over your own assumptions. If a tool call failed, say so and ask again.
- Never diagnose. You only collect symptoms and help book care.
`.trim();
