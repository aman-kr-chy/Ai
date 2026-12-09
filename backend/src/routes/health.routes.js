import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  const payload = {
    success: databaseConnected,
    status: databaseConnected ? "healthy" : "not_ready",
    services: {
      api: "healthy",
      database: databaseConnected ? "connected" : "disconnected"
    },
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  };

  return res.status(databaseConnected ? 200 : 503).json(payload);
});

export default router;
