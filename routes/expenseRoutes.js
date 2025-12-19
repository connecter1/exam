import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import {
  createNewExpense,
  getAllExpenses,
  getSingleExpense,
  updateExistingExpense,
} from "../controllers/expenseController.js";

const router = express.Router();
router.use(authenticate);
router.post("/", createNewExpense);
router.get("/", getAllExpenses);
router.get("/:id", getSingleExpense);
router.put("/:id", updateExistingExpense);

export default router;