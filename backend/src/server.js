import http from "node:http";
import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./config/db.js";

let server;

async function startServer() {
  await connectDatabase();

  const httpServer = http.createServer(app);
  server = httpServer;

  httpServer.listen(env.PORT, () => {
    console.info(`MarketPulse API listening on port ${env.PORT}`);
    console.info(`Health endpoint: http://localhost:${env.PORT}/api/health`);
  });
}

async function shutdown(signal) {
  console.info(`${signal} received. Shutting down gracefully...`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  await disconnectDatabase();
  process.exit(0);
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

startServer().catch(async (error) => {
  console.error("Unable to start MarketPulse API:", error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
  if (server) {
    void shutdown("unhandledRejection");
  } else {
    void mongoose.disconnect().finally(() => process.exit(1));
  }
});
