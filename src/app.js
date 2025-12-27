import express from "express";
import userRoutes from "./routes/user.routes.js";
import { metricsMiddleware, metricsEndpoint } from "./middlewares/metrics.js";
import logger from "./middlewares/logger.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use(metricsMiddleware);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/users", userRoutes);
app.get("/metrics", metricsEndpoint);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
