import express from "express";
import { security } from "./middlewares/security";
import routes from "./routes";
import { notFound } from "./errors/notFound";
import { errorMiddleware } from "./errors/errorMiddleware";
import { requestId } from "./middlewares/requestId";
import { loggerHttp } from "./middlewares/loggerHttp";


export const app = express();
app.use(requestId);
app.use(loggerHttp);


app.use(security);
app.use(express.json({ limit: "1mb" }));   // parser ל-JSON body
app.use("/api", routes);                    // כל הראוטים תחת /api
app.use(notFound);                          // 404
app.use(errorMiddleware);                   // טיפול שגיאות מרוכז
