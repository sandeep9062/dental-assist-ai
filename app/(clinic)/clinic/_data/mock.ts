// SAMPLE DATA ONLY. Replace these with real queries from your database/API.

export type Urgency = "emergency" | "soon" | "routine";
export type AppointmentStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";
export type Outcome = "booked" | "not_booked" | "handoff";

export type Appointment = {
  id: number;
  patient: string;
  when: string;
  dentist: string;
  type: string;
  status: AppointmentStatus;
  urgency: Urgency;
  complaint: string;
};

export type Conversation = {
  id: number;
  patient: string;
  summary: string;
  urgency: Urgency;
  outcome: Outcome;
  duration: string;
  createdAt: string;
};

export type Dentist = {
  id: number;
  name: string;
  specialty: string;
  hours: string;
  appointmentsToday: number;
  available: boolean;
};

export const appointments: Appointment[] = [
  {
    id: 1,
    patient: "Aarav Sharma",
    when: "Today, 10:00 AM",
    dentist: "Dr. Mehta",
    type: "Root canal consultation",
    status: "confirmed",
    urgency: "soon",
    complaint: "Sharp pain in lower left tooth for 3 days",
  },
  {
    id: 2,
    patient: "Priya Nair",
    when: "Today, 11:30 AM",
    dentist: "Dr. Iyer",
    type: "Routine cleaning",
    status: "confirmed",
    urgency: "routine",
    complaint: "Wants a regular cleaning",
  },
  {
    id: 3,
    patient: "Rohan Verma",
    when: "Today, 2:00 PM",
    dentist: "Dr. Mehta",
    type: "Emergency visit",
    status: "pending",
    urgency: "emergency",
    complaint: "Swelling on the jaw with fever",
  },
  {
    id: 4,
    patient: "Sneha Kapoor",
    when: "Tomorrow, 9:30 AM",
    dentist: "Dr. Iyer",
    type: "Gum check-up",
    status: "pending",
    urgency: "soon",
    complaint: "Bleeding gums while brushing",
  },
  {
    id: 5,
    patient: "Vikram Singh",
    when: "Yesterday, 4:00 PM",
    dentist: "Dr. Rao",
    type: "Chipped tooth repair",
    status: "completed",
    urgency: "routine",
    complaint: "Chipped front tooth",
  },
  {
    id: 6,
    patient: "Meera Joshi",
    when: "Yesterday, 12:00 PM",
    dentist: "Dr. Rao",
    type: "Braces review",
    status: "cancelled",
    urgency: "routine",
    complaint: "Follow-up on braces",
  },
];

export const conversations: Conversation[] = [
  {
    id: 1,
    patient: "Rohan Verma",
    summary:
      "Jaw swelling with fever for 2 days. Advised to seek urgent care. Booked the earliest slot.",
    urgency: "emergency",
    outcome: "booked",
    duration: "4 min",
    createdAt: "20 min ago",
  },
  {
    id: 2,
    patient: "Aarav Sharma",
    summary:
      "Sharp pain in lower left tooth, worse with cold drinks. Suggested a root canal consultation.",
    urgency: "soon",
    outcome: "booked",
    duration: "6 min",
    createdAt: "1 hour ago",
  },
  {
    id: 3,
    patient: "Anonymous visitor",
    summary: "Asked about teeth whitening prices. Did not book.",
    urgency: "routine",
    outcome: "not_booked",
    duration: "2 min",
    createdAt: "3 hours ago",
  },
  {
    id: 4,
    patient: "Sneha Kapoor",
    summary:
      "Bleeding gums for a week. Asked to speak to a person, so a callback was requested.",
    urgency: "soon",
    outcome: "handoff",
    duration: "5 min",
    createdAt: "Yesterday",
  },
];

export const dentists: Dentist[] = [
  {
    id: 1,
    name: "Dr. Mehta",
    specialty: "Endodontist",
    hours: "Mon to Fri, 9 AM to 5 PM",
    appointmentsToday: 6,
    available: true,
  },
  {
    id: 2,
    name: "Dr. Iyer",
    specialty: "General Dentist",
    hours: "Mon to Sat, 10 AM to 6 PM",
    appointmentsToday: 4,
    available: true,
  },
  {
    id: 3,
    name: "Dr. Rao",
    specialty: "Orthodontist",
    hours: "Tue to Sat, 11 AM to 7 PM",
    appointmentsToday: 0,
    available: false,
  },
];
