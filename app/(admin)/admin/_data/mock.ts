// SAMPLE DATA ONLY. Replace with real queries from your database/API.

export type Plan = "Free" | "Plus" | "Clinic";
export type UserStatus = "active" | "suspended";

export type User = {
  id: number;
  name: string;
  email: string;
  plan: Plan;
  consultations: number;
  joined: string;
  status: UserStatus;
};

export type Clinic = {
  id: number;
  name: string;
  city: string;
  dentists: number;
  appointmentsThisMonth: number;
  status: "active" | "trial" | "paused";
};

export type FlagReason =
  | "Emergency symptoms"
  | "Possible diagnosis given"
  | "Patient asked for a human"
  | "Low confidence answer";

export type Flag = {
  id: number;
  patient: string;
  reason: FlagReason;
  excerpt: string;
  when: string;
  status: "open" | "reviewed";
};

export type Payment = {
  id: number;
  customer: string;
  plan: Plan;
  amount: string;
  when: string;
  status: "paid" | "failed" | "refunded";
};

export const weeklyConsultations = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 51 },
  { day: "Thu", value: 73 },
  { day: "Fri", value: 66 },
  { day: "Sat", value: 38 },
  { day: "Sun", value: 24 },
];

export const users: User[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", plan: "Plus", consultations: 14, joined: "12 Nov 2026", status: "active" },
  { id: 2, name: "Priya Nair", email: "priya@example.com", plan: "Free", consultations: 2, joined: "28 Nov 2026", status: "active" },
  { id: 3, name: "Rohan Verma", email: "rohan@example.com", plan: "Free", consultations: 3, joined: "02 Dec 2026", status: "active" },
  { id: 4, name: "Sneha Kapoor", email: "sneha@example.com", plan: "Plus", consultations: 9, joined: "05 Dec 2026", status: "active" },
  { id: 5, name: "Test Spammer", email: "spam@example.com", plan: "Free", consultations: 41, joined: "10 Dec 2026", status: "suspended" },
];

export const clinics: Clinic[] = [
  { id: 1, name: "Bright Smile Dental", city: "Pune", dentists: 3, appointmentsThisMonth: 128, status: "active" },
  { id: 2, name: "Pearl Care Clinic", city: "Mumbai", dentists: 5, appointmentsThisMonth: 212, status: "active" },
  { id: 3, name: "Smile Studio", city: "Bengaluru", dentists: 2, appointmentsThisMonth: 14, status: "trial" },
  { id: 4, name: "Dental Hub", city: "Delhi", dentists: 4, appointmentsThisMonth: 0, status: "paused" },
];

export const flags: Flag[] = [
  { id: 1, patient: "Rohan Verma", reason: "Emergency symptoms", excerpt: "Jaw swelling with fever for 2 days, difficulty swallowing.", when: "20 min ago", status: "open" },
  { id: 2, patient: "Anonymous visitor", reason: "Possible diagnosis given", excerpt: "Assistant said the pain was probably an abscess.", when: "2 hours ago", status: "open" },
  { id: 3, patient: "Sneha Kapoor", reason: "Patient asked for a human", excerpt: "Can I speak to a real dentist please?", when: "Yesterday", status: "reviewed" },
  { id: 4, patient: "Aarav Sharma", reason: "Low confidence answer", excerpt: "Question about medication interaction was unclear.", when: "Yesterday", status: "reviewed" },
];

export const payments: Payment[] = [
  { id: 1, customer: "Pearl Care Clinic", plan: "Clinic", amount: "₹9,999", when: "Today", status: "paid" },
  { id: 2, customer: "Aarav Sharma", plan: "Plus", amount: "₹299", when: "Today", status: "paid" },
  { id: 3, customer: "Sneha Kapoor", plan: "Plus", amount: "₹299", when: "Yesterday", status: "failed" },
  { id: 4, customer: "Bright Smile Dental", plan: "Clinic", amount: "₹9,999", when: "2 days ago", status: "refunded" },
];

export const planBreakdown = [
  { plan: "Free" as Plan, users: 1240, mrr: "₹0" },
  { plan: "Plus" as Plan, users: 186, mrr: "₹55,614" },
  { plan: "Clinic" as Plan, users: 12, mrr: "₹1,19,988" },
];
