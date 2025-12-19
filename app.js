import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/expenseRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import "./migrate.js"
import expenseRoutes from "./routes/expenseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js"

dotenv.config();
const app = express();

app.use(bodyParser.json());
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

app.use("/api/expenses", expenseRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(errorHandler);

export default app;