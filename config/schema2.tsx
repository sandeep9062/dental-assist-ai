import {
  integer,
  pgTable,
  varchar,
  text,
  timestamp,
  json,
  jsonb,
} from "drizzle-orm/pg-core";

// Users Table
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 20 }).notNull(),
  credits: integer(),
});

// Session Chat Table

export const SessionChatTable = pgTable("chatsessions", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  sessionId: varchar({ length: 255 }).notNull(),
  createdBy: varchar({ length: 255 }).notNull(),
  notes: text().notNull(),

  selectedDoctor: jsonb("selectedDoctor").notNull(),
  conversation: jsonb("conversation"),
  report: jsonb("report"),

  voiceId: varchar({ length: 255 }),
  createdOn: timestamp({ withTimezone: true }).defaultNow().notNull(),
});
