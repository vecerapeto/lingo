import { defineConfig } from "drizzle-kit";
import "dotenv/config";
import path from "path";

export default defineConfig({
  out: path.resolve("./drizzle"),
  schema: "./db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});