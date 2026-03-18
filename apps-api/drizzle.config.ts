import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config(); // Isso aqui é o que "carrega" o seu arquivo .env

export default defineConfig({
  schema: "./src/db/schema.ts", // Deixe assim, pois você já está na pasta apps-api
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});