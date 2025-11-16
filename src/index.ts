import { app } from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { logger } from "./logger";

(async () => {
  await connectDB();
  app.listen(env.PORT, () => logger.info(`🚀 http://localhost:${env.PORT}`));
})();
