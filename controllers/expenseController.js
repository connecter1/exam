import {
  createExpense,
  getExpensesByUser,
  getExpenseById,
  updateExpense,
} from "../models/expenseModel.js";

import {
  expenseCreateSchema,
  expenseUpdateSchema,
} from "../utils/validate.js";

export const createNewExpense = async (req, res, next) => {
  try {
    const { error, value } = expenseCreateSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { title, amount, date, description } = value;

    const expenseId = await createExpense({
      userId: req.user.userId,
      title,
      amount,
      date,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      expenseId,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllExpenses = async (req, res, next) => {
  try {
    const expenses = await getExpensesByUser(req.user.userId);

    res.json({
      success: true,
      expenses,
    });
  } catch (err) {
    next(err);
  }
};

export const getSingleExpense = async (req, res, next) => {
  try {
    const expense = await getExpenseById(req.params.id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    if (expense.user_id !== req.user.userId)
      return res.status(403).json({ message: "err" });

    res.json({ success: true, expense });
  } catch (err) {
    next(err);
  }
};

export const updateExistingExpense = async (req, res, next) => {
  try {
    const { error, value } = expenseUpdateSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const expense = await getExpenseById(req.params.id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    if (expense.user_id !== req.user.userId)
      return res.status(403).json({ message: "error" });

    await updateExpense(req.params.id, req.user.userId, value);

    res.json({
      success: true,
      message: "Expense updated successfully",
    });
  } catch (err) {
    next(err);
  }
};