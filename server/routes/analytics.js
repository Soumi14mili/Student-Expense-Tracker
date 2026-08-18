const express = require('express');
const { getSummary, getCategoryBreakdown, getMonthlyTrend, getDailySpending, getInsights } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/summary', getSummary);
router.get('/categories', getCategoryBreakdown);
router.get('/monthly', getMonthlyTrend);
router.get('/daily', getDailySpending);
router.get('/insights', getInsights);

module.exports = router;
