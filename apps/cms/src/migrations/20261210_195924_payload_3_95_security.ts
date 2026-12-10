import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_seasonal_program_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_seasonal_program_divisions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_seasonal_program_columns_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_seasonal_program_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_seasonal_program" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_seasonal_program_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_seasonal_program_divisions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_seasonal_program_columns_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_seasonal_program_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_seasonal_program" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_seasonal_program_facts" CASCADE;
  DROP TABLE "pages_blocks_seasonal_program_divisions" CASCADE;
  DROP TABLE "pages_blocks_seasonal_program_columns_items" CASCADE;
  DROP TABLE "pages_blocks_seasonal_program_columns" CASCADE;
  DROP TABLE "pages_blocks_seasonal_program" CASCADE;
  DROP TABLE "_pages_v_blocks_seasonal_program_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_seasonal_program_divisions" CASCADE;
  DROP TABLE "_pages_v_blocks_seasonal_program_columns_items" CASCADE;
  DROP TABLE "_pages_v_blocks_seasonal_program_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_seasonal_program" CASCADE;
  ALTER TABLE "pages_blocks_testimonials_section_testimonials" DROP CONSTRAINT "pages_blocks_testimonials_section_testimonials_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_testimonials_section_testimonials" DROP CONSTRAINT "_pages_v_blocks_testimonials_section_testimonials_image_id_media_id_fk";
  
  ALTER TABLE "users" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
  ALTER TABLE "pages_blocks_testimonials_section_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_section_testimonials_imag_2a8b94a7_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_section_testimonials" ADD CONSTRAINT "_pages_v_blocks_testimonials_section_testimonials_i_0bb913fb_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_seasonal_program_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_seasonal_program_divisions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"birth_years" varchar
  );
  
  CREATE TABLE "pages_blocks_seasonal_program_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_seasonal_program_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_seasonal_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"dateline_note" varchar,
  	"early_bird_price" varchar,
  	"early_bird_deadline" timestamp(3) with time zone,
  	"footnote" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_new_tab" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seasonal_program_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seasonal_program_divisions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"birth_years" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seasonal_program_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seasonal_program_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seasonal_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"dateline_note" varchar,
  	"early_bird_price" varchar,
  	"early_bird_deadline" timestamp(3) with time zone,
  	"footnote" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_new_tab" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_testimonials_section_testimonials" DROP CONSTRAINT "pages_blocks_testimonials_section_testimonials_imag_2a8b94a7_fk";
  
  ALTER TABLE "_pages_v_blocks_testimonials_section_testimonials" DROP CONSTRAINT "_pages_v_blocks_testimonials_section_testimonials_i_0bb913fb_fk";
  
  ALTER TABLE "pages_blocks_seasonal_program_facts" ADD CONSTRAINT "pages_blocks_seasonal_program_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_seasonal_program_divisions" ADD CONSTRAINT "pages_blocks_seasonal_program_divisions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_seasonal_program_columns_items" ADD CONSTRAINT "pages_blocks_seasonal_program_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seasonal_program_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_seasonal_program_columns" ADD CONSTRAINT "pages_blocks_seasonal_program_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_seasonal_program" ADD CONSTRAINT "pages_blocks_seasonal_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seasonal_program_facts" ADD CONSTRAINT "_pages_v_blocks_seasonal_program_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seasonal_program_divisions" ADD CONSTRAINT "_pages_v_blocks_seasonal_program_divisions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seasonal_program_columns_items" ADD CONSTRAINT "_pages_v_blocks_seasonal_program_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seasonal_program_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seasonal_program_columns" ADD CONSTRAINT "_pages_v_blocks_seasonal_program_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seasonal_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seasonal_program" ADD CONSTRAINT "_pages_v_blocks_seasonal_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_seasonal_program_facts_order_idx" ON "pages_blocks_seasonal_program_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_seasonal_program_facts_parent_id_idx" ON "pages_blocks_seasonal_program_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seasonal_program_divisions_order_idx" ON "pages_blocks_seasonal_program_divisions" USING btree ("_order");
  CREATE INDEX "pages_blocks_seasonal_program_divisions_parent_id_idx" ON "pages_blocks_seasonal_program_divisions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seasonal_program_columns_items_order_idx" ON "pages_blocks_seasonal_program_columns_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_seasonal_program_columns_items_parent_id_idx" ON "pages_blocks_seasonal_program_columns_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seasonal_program_columns_order_idx" ON "pages_blocks_seasonal_program_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_seasonal_program_columns_parent_id_idx" ON "pages_blocks_seasonal_program_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seasonal_program_order_idx" ON "pages_blocks_seasonal_program" USING btree ("_order");
  CREATE INDEX "pages_blocks_seasonal_program_parent_id_idx" ON "pages_blocks_seasonal_program" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seasonal_program_path_idx" ON "pages_blocks_seasonal_program" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_seasonal_program_facts_order_idx" ON "_pages_v_blocks_seasonal_program_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seasonal_program_facts_parent_id_idx" ON "_pages_v_blocks_seasonal_program_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seasonal_program_divisions_order_idx" ON "_pages_v_blocks_seasonal_program_divisions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seasonal_program_divisions_parent_id_idx" ON "_pages_v_blocks_seasonal_program_divisions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seasonal_program_columns_items_order_idx" ON "_pages_v_blocks_seasonal_program_columns_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seasonal_program_columns_items_parent_id_idx" ON "_pages_v_blocks_seasonal_program_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seasonal_program_columns_order_idx" ON "_pages_v_blocks_seasonal_program_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seasonal_program_columns_parent_id_idx" ON "_pages_v_blocks_seasonal_program_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seasonal_program_order_idx" ON "_pages_v_blocks_seasonal_program" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seasonal_program_parent_id_idx" ON "_pages_v_blocks_seasonal_program" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seasonal_program_path_idx" ON "_pages_v_blocks_seasonal_program" USING btree ("_path");
  ALTER TABLE "pages_blocks_testimonials_section_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_section_testimonials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_section_testimonials" ADD CONSTRAINT "_pages_v_blocks_testimonials_section_testimonials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users" DROP COLUMN "reset_password_requested_at";`)
}
