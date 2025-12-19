import pool from "../clients/db.mysql.js";

export const getTotalSpending = async (userId, filters = {}) => {
  let query = `
    SELECT SUM(amount) AS total_spending
    FROM expenses
    WHERE user_id = ?
  `;
  const params = [userId];

  if (filters.start_date) {
    query += ` AND date >= ?`;
    params.push(filters.start_date);
  }

  if (filters.end_date) {
    query += ` AND date <= ?`;
    params.push(filters.end_date);
  }

  const [rows] = await pool.query(query, params);
  return rows[0]?.total_spending || 0;
};

export const getMonthlySpendingSummary = async (userId, year) => {
  const [rows] = await pool.query(
    `
    SELECT
      MONTH(date) AS month,
      YEAR(date) AS year,
      COUNT(*) AS expense_count,
      SUM(amount) AS total_amount,
      AVG(amount) AS average_amount
    FROM expenses
    WHERE user_id = ? AND YEAR(date) = ?
    GROUP BY YEAR(date), MONTH(date)
    ORDER BY month
    `,
    [userId, year]
  );

  const summary = [];

for (let i = 0; i < 12; i++) {
  const month = i + 1;
  const existing = rows.find(row => row.month === month);

  const item = {
    month: month,
    year: year,
    expense_count: existing ? existing.expense_count : 0,
    total_amount: existing ? Number(existing.total_amount) : 0,
    average_amount: existing ? Number(existing.average_amount) : 0
  };
  summary.push(item);
}

  return summary;
};