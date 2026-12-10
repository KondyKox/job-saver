ALTER TABLE "offers" ADD COLUMN "posted_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "expires_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "remote" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "location" text;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "employment_type" text;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "salary_min" double precision;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "salary_max" double precision;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "salary_currency" text;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "salary_unit" text;--> statement-breakpoint
ALTER TABLE "offers" ADD COLUMN "raw" jsonb;