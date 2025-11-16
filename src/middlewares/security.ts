import helmet from "helmet";
import cors from "cors";

export const security = [
  helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }),
  cors(),
];
