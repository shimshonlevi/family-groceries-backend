import pinoHttp from "pino-http";
import { logger } from "../logger";

export const loggerHttp = pinoHttp({
  logger,
  // אל תרשום health
  autoLogging: { ignore: (req) => req.url === "/api/health" },

  // הסתר כותרות רגישות
  redact: { paths: ["req.headers.authorization", "req.headers.cookie"], censor: "[redacted]" },

  // מה מדפיסים על req/res
  serializers: {
    req(req) { return { id: (req as any).id, method: req.method, url: req.url }; },
    res(res) { return { statusCode: res.statusCode }; },
  },

  // הודעות קצרות
  customSuccessMessage: (req, res) =>
    `${req.method} ${req.url} -> ${res.statusCode} ${(res as any).responseTime}ms`,
  customErrorMessage: (req, res, err) =>
    `ERR ${req.method} ${req.url} -> ${res.statusCode} ${(res as any).responseTime}ms: ${err?.message}`,
});
