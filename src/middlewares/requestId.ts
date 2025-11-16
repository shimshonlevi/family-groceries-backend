import type { Request, Response, NextFunction } from "express";
import { nanoid } from "nanoid";

export function requestId(req: Request, _res: Response, next: NextFunction) {
  (req as any).id = (req.headers["x-request-id"] as string) || nanoid();
  next();
}
