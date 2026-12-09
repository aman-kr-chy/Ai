import { ZodError } from "zod";
import { env } from "../config/env.js";
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const validation = error instanceof ZodError;
  const status = validation ? 400 : Number.isInteger(error.statusCode) && error.statusCode >= 400 ? error.statusCode : 500;
  const response = { success: false, message: status >= 500 && env.NODE_ENV === "production" ? "Internal server error" : error.message };
  if (validation) response.errors = error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }));
  if (env.NODE_ENV !== "production" && status >= 500) response.stack = error.stack;
  return res.status(status).json(response);
}