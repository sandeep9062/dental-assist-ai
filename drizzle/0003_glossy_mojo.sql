CREATE TYPE "public"."appointment_status" AS ENUM('pending', 'confirmed', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."flag_reason" AS ENUM('emergency_symptoms', 'possible_diagnosis_given', 'asked_for_human', 'low_confidence');--> statement-breakpoint
CREATE TYPE "public"."outcome" AS ENUM('booked', 'not_booked', 'handoff');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('paid', 'failed', 'refunded');--> statement-breakpoint
CREATE TYPE "public"."plan" AS ENUM('free', 'plus', 'clinic');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('user', 'clinic_staff', 'admin');--> statement-breakpoint
CREATE TYPE "public"."session_status" AS ENUM('in_progress', 'completed', 'failed');--> statement-breakpoint
CREATE TYPE "public"."urgency" AS ENUM('routine', 'soon', 'emergency');--> statement-breakpoint
CREATE TYPE "public"."user_status" AS ENUM('active', 'suspended');--> statement-breakpoint
CREATE TABLE "ai_agents" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "ai_agents_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"image" varchar(500) NOT NULL,
	"specialist" varchar(120) NOT NULL,
	"description" text NOT NULL,
	"voiceId" varchar(255) NOT NULL,
	"agentPrompt" text NOT NULL,
	"promptVersion" integer DEFAULT 1 NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointments" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "appointments_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userId" integer NOT NULL,
	"clinicId" integer NOT NULL,
	"dentistId" integer,
	"chatSessionId" integer,
	"visitType" varchar(120) NOT NULL,
	"startsAt" timestamp with time zone NOT NULL,
	"status" "appointment_status" DEFAULT 'pending' NOT NULL,
	"urgency" "urgency" DEFAULT 'routine' NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_logs" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "audit_logs_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"actorId" integer,
	"action" varchar(80) NOT NULL,
	"targetType" varchar(40),
	"targetId" integer,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clinics" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "clinics_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"city" varchar(120),
	"status" varchar(20) DEFAULT 'trial' NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "consents" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "consents_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userId" integer NOT NULL,
	"type" varchar(40) NOT NULL,
	"version" varchar(20) NOT NULL,
	"grantedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dentists" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "dentists_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"clinicId" integer NOT NULL,
	"name" varchar(255) NOT NULL,
	"image" varchar(500),
	"specialty" varchar(120),
	"workingHours" jsonb,
	"active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "flags" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "flags_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"chatSessionId" integer NOT NULL,
	"reason" "flag_reason" NOT NULL,
	"excerpt" text,
	"reviewedBy" integer,
	"reviewedAt" timestamp with time zone,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "payments_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userId" integer,
	"clinicId" integer,
	"plan" "plan" NOT NULL,
	"amountPaise" integer NOT NULL,
	"currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"status" "payment_status" NOT NULL,
	"provider" varchar(40),
	"providerPaymentId" varchar(255),
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payments_providerPaymentId_unique" UNIQUE("providerPaymentId")
);
--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "phone" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "credits" SET DEFAULT 3;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "credits" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "userId" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "agentId" integer;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "status" "session_status" DEFAULT 'in_progress' NOT NULL;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "urgency" "urgency";--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "outcome" "outcome";--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "durationSeconds" integer;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD COLUMN "endedAt" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "image" varchar(500);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "plan" "plan" DEFAULT 'free' NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "role" "role" DEFAULT 'user' NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "status" "user_status" DEFAULT 'active' NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "clinicId" integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "createdAt" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "updatedAt" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_clinicId_clinics_id_fk" FOREIGN KEY ("clinicId") REFERENCES "public"."clinics"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_dentistId_dentists_id_fk" FOREIGN KEY ("dentistId") REFERENCES "public"."dentists"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_chatSessionId_chatsessions_id_fk" FOREIGN KEY ("chatSessionId") REFERENCES "public"."chatsessions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actorId_users_id_fk" FOREIGN KEY ("actorId") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dentists" ADD CONSTRAINT "dentists_clinicId_clinics_id_fk" FOREIGN KEY ("clinicId") REFERENCES "public"."clinics"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flags" ADD CONSTRAINT "flags_chatSessionId_chatsessions_id_fk" FOREIGN KEY ("chatSessionId") REFERENCES "public"."chatsessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flags" ADD CONSTRAINT "flags_reviewedBy_users_id_fk" FOREIGN KEY ("reviewedBy") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_clinicId_clinics_id_fk" FOREIGN KEY ("clinicId") REFERENCES "public"."clinics"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "appointments_clinic_time_idx" ON "appointments" USING btree ("clinicId","startsAt");--> statement-breakpoint
CREATE INDEX "appointments_user_idx" ON "appointments" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "audit_actor_idx" ON "audit_logs" USING btree ("actorId","createdAt");--> statement-breakpoint
CREATE INDEX "consents_user_idx" ON "consents" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "dentists_clinic_idx" ON "dentists" USING btree ("clinicId");--> statement-breakpoint
CREATE INDEX "flags_open_idx" ON "flags" USING btree ("reviewedAt");--> statement-breakpoint
CREATE INDEX "payments_user_idx" ON "payments" USING btree ("userId");--> statement-breakpoint
ALTER TABLE "chatsessions" ADD CONSTRAINT "chatsessions_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chatsessions" ADD CONSTRAINT "chatsessions_agentId_ai_agents_id_fk" FOREIGN KEY ("agentId") REFERENCES "public"."ai_agents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_clinicId_clinics_id_fk" FOREIGN KEY ("clinicId") REFERENCES "public"."clinics"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "chatsessions_session_id_idx" ON "chatsessions" USING btree ("sessionId");--> statement-breakpoint
CREATE INDEX "chatsessions_user_idx" ON "chatsessions" USING btree ("userId","createdOn");--> statement-breakpoint
CREATE INDEX "chatsessions_urgency_idx" ON "chatsessions" USING btree ("urgency");--> statement-breakpoint
CREATE INDEX "users_clinic_idx" ON "users" USING btree ("clinicId");--> statement-breakpoint
ALTER TABLE "chatsessions" DROP COLUMN "createdBy";