import http from "node:http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./config/db.js";

let server;
async function startServer() {
  await connectDatabase();
  server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: env.CLIENT_URL.split(",").map((x) => x.trim()), credentials: true }
  });
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Authentication required"));
      const payload = jwt.verify(token, env.JWT_SECRET);
      socket.userId = payload.sub;
      next();
    } catch {
      next(new Error("Invalid session"));
    }
  });
  io.on("connection", (socket) => {
    socket.join("user:" + socket.userId);
  });
  globalThis.marketPulseIO = io;
  server.listen(env.PORT, () => console.info("MarketPulse API listening on " + env.PORT));
}
async function shutdown(signal) {
  console.info(signal + " received. Closing server.");
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDatabase();
  process.exit(0);
}
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
startServer().catch(async (error) => {
  console.error("Unable to start API:", error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
  if (server) void shutdown("unhandledRejection");
  else void mongoose.disconnect().finally(() => process.exit(1));
});