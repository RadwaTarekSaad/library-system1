import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error,req,res,next) => {
  console.error(error);

  const statusCode =
    typeof error.statusCode === "number" ? error.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal Server Error": error.message || "Something went wrong",
  });
};