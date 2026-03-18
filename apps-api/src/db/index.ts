import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL!;

// Esse é o "Cabo de Conexão" que o seu código vai usar
const client = postgres(connectionString);
export const db = drizzle(client);