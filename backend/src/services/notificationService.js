import Notification from "../models/Notification.js";
export async function createNotification(data) {
  const notification = await Notification.create(data);
  const io = globalThis.marketPulseIO;
  if (io) io.to("user:" + data.userId.toString()).emit("notification:new", notification);
  return notification;
}