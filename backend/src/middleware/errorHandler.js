import { ZodError } from "zod";
import { env } from "../config/env.js";

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const isValidationError = error instanceof ZodError;
  const statusCode = isValidationError
    ? 400
    : Number.isInteger(error.statusCode) && error.statusCode >= 400
      ? error.statusCode
      : 500;

  const message = statusCode >= 500 && env.NODE_ENV === "production"
    ? "Internal server error"
    : error.message || "Something went wrong";

  const response = {
    success: false,
    message
  };

  if (isValidationError) {
    response.errors = error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message
    }));
  }

  if (env.NODE_ENV !== "production" && statusCode >= 500) {
    response.stack = error.stack;
  }

  return res.status(statusCode).json(response);
}
