// lib/vapi-booking-tools.ts
// Prompt + client-side tools for the typed-details fallback and slot booking.

export const BOOKING_AGENT_PROMPT = `
Contact details and booking (follow exactly):
- When the consultation is done, ask for the patient's phone number and locality by voice, one at a time. Read each back to confirm.
- If you cannot understand a detail after two tries, or the patient says they cannot say it clearly, ask: "Would you like to type it instead?" Only if they say yes, call show_contact_inputs. Never show the inputs in any other situation.
- Once a detail is confirmed by voice, call save_contact_details with the phone number and locality.
- To book, first check that the patient wants an appointment, then call show_booking_calendar and ask them to pick a date and time slot on screen. Do not suggest dates or times yourself.
- After the patient picks a slot you will get a message starting with [UI]. Tell them the exact date and time they selected and say it has been noted. Do not claim the clinic has confirmed it.`;

export const BOOKING_TOOLS = [
  {
    type: "function",
    async: true,
    function: {
      name: "show_contact_inputs",
      description:
        "Show typed input boxes for phone number and locality. Call ONLY after the patient has agreed to type because speaking the details is not working.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "save_contact_details",
      description:
        "Save the phone number and locality the patient said out loud and confirmed.",
      parameters: {
        type: "object",
        properties: {
          phone: { type: "string", description: "Phone number, digits only." },
          locality: {
            type: "string",
            description: "Area or city of the patient.",
          },
        },
        required: ["phone", "locality"],
      },
    },
  },
  {
    type: "function",
    async: true,
    function: {
      name: "show_booking_calendar",
      description:
        "Show the calendar and time slots so the patient can pick an appointment date and time.",
      parameters: { type: "object", properties: {} },
    },
  },
];

/** Keeps digits (and a leading +). */
export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return raw.trim().startsWith("+") ? `+${digits}` : digits;
}

/** 10 to 13 digits covers local numbers and numbers with a country code. */
export function isValidPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}
