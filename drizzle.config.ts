import process from "node:process";
import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

if (process.env.NODE_ENV === "development")
  dotenv.config({ path: ".env.development.local" });

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url)
  throw new Error("DATABASE_URL (or DATABASE_URL_UNPOOLED) is required");

export default defineConfig({
  out: "./migrations",
  schema: "./lib/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: { url },
  migrations: {
    table: "drizzle_migrations"
  },
  strict: process.env.NODE_ENV === "production",
  verbose: true,
  casing: "snake_case"
});
