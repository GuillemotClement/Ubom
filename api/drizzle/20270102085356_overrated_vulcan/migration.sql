CREATE TYPE "role" AS ENUM('user', 'admin');--> statement-breakpoint
CREATE TABLE "hub" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL,
	"street" text NOT NULL,
	"city" text NOT NULL,
	"country" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"invitation_key" text NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "hub_role" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hub_status" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hub_user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"hub_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"hub_role_id" uuid NOT NULL,
	"hub_status_id" uuid NOT NULL,
	"is_principal" boolean DEFAULT false NOT NULL,
	"is_owner" boolean NOT NULL,
	"is_accepted" boolean DEFAULT false NOT NULL,
	"submited_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"joined_at" timestamp with time zone,
	CONSTRAINT "hub_user_user_id_hub_id_unique" UNIQUE("user_id","hub_id")
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" text PRIMARY KEY,
	"user_id" text NOT NULL,
	"created_at" timestamp with time zone NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"last_active_at" timestamp with time zone NOT NULL,
	"mfa" text,
	"metadata" jsonb
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" text NOT NULL UNIQUE,
	"password_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"role" "role" DEFAULT 'user'::"role" NOT NULL
);
--> statement-breakpoint
CREATE INDEX "sessions_user_id_idx" ON "sessions" ("user_id");--> statement-breakpoint
CREATE INDEX "sessions_expires_at_idx" ON "sessions" ("expires_at");--> statement-breakpoint
ALTER TABLE "hub_user" ADD CONSTRAINT "hub_user_hub_id_hub_id_fkey" FOREIGN KEY ("hub_id") REFERENCES "hub"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hub_user" ADD CONSTRAINT "hub_user_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "hub_user" ADD CONSTRAINT "hub_user_hub_role_id_hub_role_id_fkey" FOREIGN KEY ("hub_role_id") REFERENCES "hub_role"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hub_user" ADD CONSTRAINT "hub_user_hub_status_id_hub_status_id_fkey" FOREIGN KEY ("hub_status_id") REFERENCES "hub_status"("id") ON DELETE RESTRICT;