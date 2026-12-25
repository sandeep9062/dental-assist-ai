import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const roleEnum = pgEnum("role", ["user", "clinic_staff", "admin"]);
export const userStatusEnum = pgEnum("user_status", ["active", "suspended"]);
export const urgencyEnum = pgEnum("urgency", ["routine", "soon", "emergency"]);
export const sessionStatusEnum = pgEnum("session_status", [
  "in_progress",
  "completed",
  "failed",
]);
export const outcomeEnum = pgEnum("outcome", [
  "booked",
  "not_booked",
  "handoff",
]);
export const appointmentStatusEnum = pgEnum("appointment_status", [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
]);
export const flagReasonEnum = pgEnum("flag_reason", [
  "emergency_symptoms",
  "possible_diagnosis_given",
  "asked_for_human",
  "low_confidence",
]);
export const planEnum = pgEnum("plan", ["free", "plus", "clinic"]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "paid",
  "failed",
  "refunded",
]);

/* ------------------------------------------------------------------ */
/* Clinics and people                                                  */
/* ------------------------------------------------------------------ */

export const clinicsTable = pgTable("clinics", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  city: varchar({ length: 120 }),
  status: varchar({ length: 20 }).notNull().default("trial"), // trial | active | paused
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});

export const usersTable = pgTable(
  "users",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    // Store a bcrypt/argon2 HASH only, never the plain password.
    // Skip this column entirely if you use an auth provider.
    password: varchar({ length: 255 }).notNull(),
    phone: varchar({ length: 20 }).notNull(),
    // Optional profile photo: store the file's URL (or storage key), not the image itself
    image: varchar({ length: 500 }),
    credits: integer().notNull().default(3),
    plan: planEnum().notNull().default("free"),
    role: roleEnum().notNull().default("user"),
    status: userStatusEnum().notNull().default("active"),
    // Set for clinic_staff users
    clinicId: integer().references(() => clinicsTable.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("users_clinic_idx").on(t.clinicId)],
);

// Human dentists who work at a clinic
export const dentistsTable = pgTable(
  "dentists",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    clinicId: integer()
      .notNull()
      .references(() => clinicsTable.id, { onDelete: "cascade" }),
    name: varchar({ length: 255 }).notNull(),
    // Professional photo shown to patients (URL or storage key)
    image: varchar({ length: 500 }),
    specialty: varchar({ length: 120 }),
    // e.g. { "mon": ["09:00","17:00"], "tue": [...] }
    workingHours: jsonb(),
    active: boolean().notNull().default(true),
  },
  (t) => [index("dentists_clinic_idx").on(t.clinicId)],
);

/* ------------------------------------------------------------------ */
/* AI agents (replaces the hardcoded AIDoctorAgents list)              */
/* ------------------------------------------------------------------ */

export const aiAgentsTable = pgTable("ai_agents", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  image: varchar({ length: 500 }).notNull(),
  specialist: varchar({ length: 120 }).notNull(),
  description: text().notNull(),
  voiceId: varchar({ length: 255 }).notNull(),
  agentPrompt: text().notNull(),
  // Bump when the prompt changes so old sessions show which version ran
  promptVersion: integer().notNull().default(1),
  active: boolean().notNull().default(true),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});

/* ------------------------------------------------------------------ */
/* Consultations                                                       */
/* ------------------------------------------------------------------ */

export const SessionChatTable = pgTable(
  "chatsessions",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    sessionId: varchar({ length: 255 }).notNull(),
    // Real foreign key instead of the email string
    userId: integer()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    agentId: integer().references(() => aiAgentsTable.id, {
      onDelete: "set null",
    }),
    notes: text().notNull(),

    // Snapshot of the agent at the time, so history never changes
    selectedDoctor: jsonb("selectedDoctor").notNull(),
    conversation: jsonb("conversation"),
    report: jsonb("report"),

    voiceId: varchar({ length: 255 }),
    status: sessionStatusEnum().notNull().default("in_progress"),
    urgency: urgencyEnum(),
    outcome: outcomeEnum(),
    durationSeconds: integer(),
    createdOn: timestamp({ withTimezone: true }).defaultNow().notNull(),
    endedAt: timestamp({ withTimezone: true }),
  },
  (t) => [
    uniqueIndex("chatsessions_session_id_idx").on(t.sessionId),
    index("chatsessions_user_idx").on(t.userId, t.createdOn),
    index("chatsessions_urgency_idx").on(t.urgency),
  ],
);

/* ------------------------------------------------------------------ */
/* Appointments                                                        */
/* ------------------------------------------------------------------ */

export const appointmentsTable = pgTable(
  "appointments",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    clinicId: integer()
      .notNull()
      .references(() => clinicsTable.id, { onDelete: "cascade" }),
    dentistId: integer().references(() => dentistsTable.id, {
      onDelete: "set null",
    }),
    // The consultation that led to this booking
    chatSessionId: integer().references(() => SessionChatTable.id, {
      onDelete: "set null",
    }),
    visitType: varchar({ length: 120 }).notNull(),
    startsAt: timestamp({ withTimezone: true }).notNull(),
    status: appointmentStatusEnum().notNull().default("pending"),
    urgency: urgencyEnum().notNull().default("routine"),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    index("appointments_clinic_time_idx").on(t.clinicId, t.startsAt),
    index("appointments_user_idx").on(t.userId),
  ],
);

/* ------------------------------------------------------------------ */
/* AI safety                                                           */
/* ------------------------------------------------------------------ */

export const flagsTable = pgTable(
  "flags",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    chatSessionId: integer()
      .notNull()
      .references(() => SessionChatTable.id, { onDelete: "cascade" }),
    reason: flagReasonEnum().notNull(),
    excerpt: text(),
    reviewedBy: integer().references(() => usersTable.id, {
      onDelete: "set null",
    }),
    reviewedAt: timestamp({ withTimezone: true }), // null = still open
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("flags_open_idx").on(t.reviewedAt)],
);

/* ------------------------------------------------------------------ */
/* Payments                                                            */
/* ------------------------------------------------------------------ */

export const paymentsTable = pgTable(
  "payments",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer().references(() => usersTable.id, { onDelete: "set null" }),
    clinicId: integer().references(() => clinicsTable.id, {
      onDelete: "set null",
    }),
    plan: planEnum().notNull(),
    // Store money as the smallest unit (paise), never floats
    amountPaise: integer().notNull(),
    currency: varchar({ length: 3 }).notNull().default("INR"),
    status: paymentStatusEnum().notNull(),
    provider: varchar({ length: 40 }), // e.g. razorpay
    providerPaymentId: varchar({ length: 255 }).unique(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("payments_user_idx").on(t.userId)],
);

/* ------------------------------------------------------------------ */
/* Subscription plans (drives the public pricing page)                */
/* ------------------------------------------------------------------ */

export const plansTable = pgTable("plans", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 120 }).notNull(),
  slug: varchar({ length: 120 }).notNull().unique(),
  description: text().notNull().default(""),
  // Price in the smallest currency unit (paise), never floats
  price: integer().notNull(),
  currency: varchar({ length: 3 }).notNull().default("INR"),
  interval: varchar({ length: 20 }).notNull().default("month"), // month | year | forever | custom
  features: jsonb().notNull(),
  cta: varchar({ length: 120 }).notNull().default("Choose plan"),
  href: varchar({ length: 255 }).notNull().default("/sign-in"),
  isActive: boolean().notNull().default(true),
  isFeatured: boolean().notNull().default(false),
  sortOrder: integer().notNull().default(0),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});

/* ------------------------------------------------------------------ */
/* Privacy and compliance                                              */
/* ------------------------------------------------------------------ */

// Record what each user agreed to, and which version of the text
export const consentsTable = pgTable(
  "consents",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    type: varchar({ length: 40 }).notNull(), // voice_recording | terms | privacy
    version: varchar({ length: 20 }).notNull(),
    grantedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("consents_user_idx").on(t.userId)],
);

// Who viewed which patient data (admins and clinic staff)
export const auditLogsTable = pgTable(
  "audit_logs",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    actorId: integer().references(() => usersTable.id, {
      onDelete: "set null",
    }),
    action: varchar({ length: 80 }).notNull(), // e.g. view_session
    targetType: varchar({ length: 40 }),
    targetId: integer(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("audit_actor_idx").on(t.actorId, t.createdAt)],
);
