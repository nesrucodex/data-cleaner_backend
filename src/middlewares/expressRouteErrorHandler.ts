import { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import logger from "../libs/logger";
import APIResponseWriter from "../utils/apiResponseWriter";

const expressRouteErrorHandlerMiddleware: ErrorRequestHandler = (
  err: any,
  _: Request,
  res: Response,
  __: NextFunction
) => {
  logger.error(err);

  const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  let message = err.message || "Something went wrong";

  // Prisma v6-safe handling using error codes without instanceof checks
  const code = err?.code as string | undefined;
  const meta = (err?.meta || {}) as Record<string, any>;

  if (code === "P2002") {
    message = `Duplicate value for unique field: ${meta?.target || "unknown"}`;
  } else if (code === "P2025") {
    message = meta?.cause || "Record not found";
  } else if (code === "P1001") {
    message = "Can't reach database server.";
  } else if (code && typeof err?.message === "string") {
    message = `Prisma error (${code}): ${err.message}`;
  }

  // Keep P1001 guard if thrown without standard structure
  if (!code && err?.code === "P1001") {
    message = "Can't reach database server.";
  }

  APIResponseWriter({
    res,
    statusCode,
    success: false,
    message,
    data: null,
    error: err,
  });
};
export { expressRouteErrorHandlerMiddleware };
export default expressRouteErrorHandlerMiddleware;
