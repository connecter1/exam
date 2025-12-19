import Joi from "joi";
import { getCategoriesByUser, getCategoryByName, createCategory } from "../models/categoryModel.js";

const categorySchema = Joi.object({
  name: Joi.string().min(1).max(50).required(),
  color: Joi.string()
    .pattern(/^#([0-9A-Fa-f]{6})$/)
    .optional(),
});

export const getUserCategories = async (req, res, next) => {
  try {
    const categories = await getCategoriesByUser(req.user.userId);

    res.json({
      success: true,
      categories,
    });
  } catch (err) {
    next(err);
  }
};

export const createNewCategory = async (req, res, next) => {
  try {
    const { error, value } = categorySchema.validate(req.body);
    if (error)
      return res.status(400).json({ message: error.details[0].message });

    const { name, color } = value;

    const existing = await getCategoryByName(req.user.userId, name);
    if (existing)
      return res
        .status(400)
        .json({ message: "Category name already exists" });

    const categoryId = await createCategory({
      userId: req.user.userId,
      name,
      color,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      categoryId,
    });
  } catch (err) {
    next(err);
  }
};