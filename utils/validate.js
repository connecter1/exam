import Joi from "joi";
export const expenseCreateSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  amount: Joi.number().positive().precision(2).required(),
  date: Joi.date().iso().required(),
  description: Joi.string().max(500).allow(""),
});


export const expenseUpdateSchema = Joi.object({
  title: Joi.string().min(1).max(200),
  amount: Joi.number().positive().precision(2),
  date: Joi.date().iso(),
  description: Joi.string().max(500).allow(""),
}).min(1);

export const isValidUsername = (username) => /^[A-Za-z0-9_]{3,50}$/.test(username);
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isValidPassword = (password) => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);