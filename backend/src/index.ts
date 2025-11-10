import cors from "cors";
import express, { type Request, type Response } from "express";
import { config } from "./config";
import { todosRouter } from "./routes/todos";

const app = express();

app.disable("x-powered-by");

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/healthz", (_req: Request, res: Response) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/todos", todosRouter);

app.listen(config.port, () => {
  console.log(`Backend ready on port ${config.port}`);
});
