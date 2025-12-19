import pool from "../clients/db.mysql.js";
import { v4 as uuidv4 } from "uuid";

export const createExpense = async (expenseData) => {
  const id = uuidv4();
  const { userId, title, amount, date, description } = expenseData;

  await pool.query(
    `
    INSERT INTO expenses (id, user_id, title, amount, date, description)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [id, userId, title, amount, date, description]
  );

  return id;
};

export const getExpensesByUser = async (userId, filters = {}) => {
  let query = `
    SELECT e.id, e.title, e.amount, e.date, e.description, e.created_at
    FROM expenses e
    WHERE e.user_id = ?
  `;
  const params = [userId];

  if (filters.start_date) {
    query += ` AND e.date >= ?`;
    params.push(filters.start_date);
  }

  if (filters.end_date) {
    query += ` AND e.date <= ?`;
    params.push(filters.end_date);
  }

  query += ` ORDER BY e.date DESC`;

  const [rows] = await pool.query(query, params);
  return rows;
};


export const getExpenseById = async (id) => {
  const [rows] = await pool.query(
    `
    SELECT e.*
    FROM expenses e
    WHERE e.id = ?
    `,
    [id]
  );
  return rows[0];
};

export const updateExpense = async (id, userId, updates) => {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(updates)) {
    fields.push(`${key} = ?`);
    values.push(value);
  }

  if (fields.length === 0) return;

  const sql = `
    UPDATE expenses
    SET ${fields.join(", ")}, updated_at = NOW()
    WHERE id = ? AND user_id = ?
  `;
  values.push(id, userId);

  await pool.query(sql, values);
};