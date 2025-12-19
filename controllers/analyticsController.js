import { getTotalSpending, getMonthlySpendingSummary } from "../models/analyticsModel.js";

export const getTotalSpendingAnalytics = async (req, res, next) => {
  try {
    const filters = {
      start_date: req.query.start_date,
      end_date: req.query.end_date,
    };

    const total =  await getTotalSpending(req.user.userId, filters);

    res.json({
      success: true,
      total_spending: Number(total),
      period: {
        start_date: filters.start_date || null,
        end_date: filters.end_date || null,

      },
    });
  } catch (err) {
    next(err);
  }
};
export const getMonthlySpendingAnalytics = async (req, res, next) => {
  try {
     const year = parseInt(req.query.year, 10) || new Date().getFullYear();

    const summary = await getMonthlySpendingSummary(req.user.userId, year);



    res.json({
      success: true,
      year,
      monthly_summary: summary,
    });
  } catch (err) {
    next(err);
  }
};