import type { Request, Response, NextFunction } from "express";

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err?.statusCode || 500;
  const message = err?.expose ? err.message : "Internal server error";
  console.error(err);
  res.status(status).json({ message });
}
