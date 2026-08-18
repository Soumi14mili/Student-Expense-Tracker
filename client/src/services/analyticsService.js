import api from './api';

export const analyticsService = {
  getSummary: () => api.get('/analytics/summary'),
  getCategories: (params) => api.get('/analytics/categories', { params }),
  getMonthlyTrend: (params) => api.get('/analytics/monthly', { params }),
  getDailySpending: (params) => api.get('/analytics/daily', { params }),
  getInsights: () => api.get('/analytics/insights'),
};
