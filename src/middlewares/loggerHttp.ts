import pinoHttp from "pino-http";
import { logger } from "../logger";

export const loggerHttp = pinoHttp({
  logger,
  customProps: (req) => ({ reqId: (req as any).id }),
  autoLogging: true,
});
