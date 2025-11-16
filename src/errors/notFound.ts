import type { Request, Response, NextFunction } from "express";

export function notFound(_req: Request, _res: Response, next: NextFunction) {
  next({ statusCode: 404, expose: true, message: "Route not found" });
}
