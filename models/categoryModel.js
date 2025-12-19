import pool from "../clients/db.mysql.js";
import { v4 as uuidv4 } from "uuid";

export const getCategoriesByUser = async (userId) => {
  const [rows] = await pool.query(
    `
    SELECT id, name, color
    FROM categories
    WHERE user_id = ?
    ORDER BY name ASC
    `,
    [userId]
  );
  return rows;
};

export const getCategoryByName = async (userId, name) => {
  const [rows] = await pool.query(
    `
    SELECT id, name
    FROM categories
    WHERE user_id = ? AND LOWER(name) = LOWER(?)
    `,
    [userId, name]
  );
  return rows[0];
};

export const createCategory = async ({ userId, name, color }) => {
  const id = uuidv4();
  const [result] = await pool.query(
    `
    INSERT INTO categories (id, user_id, name, color)
    VALUES (?, ?, ?, ?)
    `,
    [id, userId, name, color || null]
  );
  return id;
};