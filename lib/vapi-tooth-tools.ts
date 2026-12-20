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
        "Open the tooth chart on the patient's screen so they can tap the tooth that hurts. Call this when the patient says they have tooth or mouth pain but has not clearly said which tooth. After calling it, ask them to tap the tooth and wait.",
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
        "Show a tooth on the patient's chart and optionally mark the problems they described. Call it every time the patient mentions a specific tooth or area.",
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
The patient has a tooth chart on their screen. It is hidden until you open it.

Flow:
1. When the patient says they have pain or a problem with their teeth but has not clearly said which tooth, call show_tooth_chart. Then say ONE short sentence, for example: "I've opened a tooth chart on your screen. Please tap the tooth that's bothering you." After that, stop talking and wait.
2. When a message starting with [UI] says the patient tapped a tooth, tell them which one in plain words ("You selected your upper left first molar."). Then continue the conversation normally: ask how long it has hurt, what the pain feels like, what triggers it. Do not ask them to select it again.
3. Once you know the problem, call select_tooth with that tooth (use the fdi number from the [UI] message) and the matching problems, so it is recorded.
4. If the patient names the tooth clearly by voice, skip step 1 and call select_tooth directly. That also opens the chart.
5. If more than one tooth is involved, repeat from step 1 or 3 for each.

Rules:
- "Right" and "left" always mean the PATIENT's right and left.
- If you cannot tell which tooth they mean, ask one short question or open the chart.
- Messages starting with [UI] are what actually happened on screen. Trust them over your own assumptions. If a tool call failed, say so and ask again.
- Never diagnose. You only collect symptoms and help book care.
`.trim();
