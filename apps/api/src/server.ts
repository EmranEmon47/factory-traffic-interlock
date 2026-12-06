import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { healthRouter } from "./routes/health.js";

export const app = express();
app.use(cors({ origin: env.FRONTEND_ORIGIN }));
app.use(express.json());
app.use((request, _response, next) => {
  console.info(`${new Date().toISOString()} ${request.method} ${request.path}`);
  next();
});
app.use("/api", healthRouter);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(env.API_PORT, env.API_HOST, () => {
    console.info(`Factory Traffic API listening on http://${env.API_HOST}:${env.API_PORT}`);
  });
}
