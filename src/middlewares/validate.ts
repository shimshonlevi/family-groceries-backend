import type { Request, Response, NextFunction } from "express";
import type { ZodTypeAny, ZodError, ZodIssue } from "zod";

type SchemaParts = {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
};

export function validate(schema: SchemaParts) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schema.params) req.params = schema.params.parse(req.params) as any;
      if (schema.query)  req.query  = schema.query.parse(req.query) as any;
      if (schema.body)   req.body   = schema.body.parse(req.body);
      next();
    } catch (e) {
      const ze = e as ZodError;
      const msg = ze.issues.map((i: ZodIssue) => i.message).join(", ");
      next({ statusCode: 400, expose: true, message: msg });
    }
  };
}
