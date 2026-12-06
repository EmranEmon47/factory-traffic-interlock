import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { z } from "zod";

const rootEnv = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../.env");
dotenv.config({ path: rootEnv });

const schema = z.object({
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  API_HOST: z.string().default("127.0.0.1"),
  FRONTEND_ORIGIN: z.string().url().default("http://localhost:3000"),
});

export const env = schema.parse(process.env);
