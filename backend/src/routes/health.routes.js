import { Router } from "express";
import mongoose from "mongoose";
const router = Router();
router.get("/", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  return res.status(connected ? 200 : 503).json({
    success: connected,
    status: connected ? "healthy" : "not_ready",
    services: { api: "healthy", database: connected ? "connected" : "disconnected" },
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});
export default router;