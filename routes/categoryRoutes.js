import express from "express";
import { getUserCategories, createNewCategory } from "../controllers/categoryController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", authenticate, getUserCategories);
router.post("/", authenticate, createNewCategory);

export default router;