CREATE TABLE "plans" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "plans_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(120) NOT NULL,
	"slug" varchar(120) NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"price" integer NOT NULL,
	"currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"interval" varchar(20) DEFAULT 'month' NOT NULL,
	"features" jsonb NOT NULL,
	"cta" varchar(120) DEFAULT 'Choose plan' NOT NULL,
	"href" varchar(255) DEFAULT '/sign-in' NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"isFeatured" boolean DEFAULT false NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "plans_slug_unique" UNIQUE("slug")
);--> statement-breakpoint
INSERT INTO "plans" ("name", "slug", "description", "price", "currency", "interval", "features", "cta", "href", "isActive", "isFeatured", "sortOrder") VALUES
('Free', 'free', 'Try the assistant and see if it fits you.', 0, 'INR', 'forever', '["3 AI consultations per month","Talk by voice, any time of day","Consultation history","General guidance on the right type of visit"]', 'Get started', '/sign-in', true, false, 0),
('Plus', 'plus', 'For people who want regular, unlimited access.', 59900, 'INR', 'month', '["Unlimited AI consultations","Downloadable consultation reports","Profiles for up to 4 family members","Appointment reminders","Priority support"]', 'Choose Plus', '/sign-in', true, true, 1),
('Clinic', 'clinic', 'Bring the assistant to your practice and patients.', 0, 'INR', 'custom', '["Clinic dashboard with patient summaries","Urgency tags on every conversation","Multiple dentists and schedules","Calendar and booking integration","Your clinic name and branding"]', 'Contact us', 'mailto:sandeepsaini157219@gmail.com', true, false, 2);
--> statement-breakpoint
