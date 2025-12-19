import express from "express";
import { getTotalSpendingAnalytics, getMonthlySpendingAnalytics } from "../controllers/analyticsController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/total", authenticate, getTotalSpendingAnalytics);
router.get("/monthly", authenticate, getMonthlySpendingAnalytics);

export default router;