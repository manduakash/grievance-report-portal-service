import express from 'express';
import CampaignController from '../controllers/campaignController.js';

const router = express.Router();

// 1. Metrics API (Bento Cards)
// GET /api/campaign/metrics?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
router.get('/metrics', CampaignController.getMetrics);

// 2. Data Table API (With Search, Filter, Pagination)
// GET /api/campaign/logs?startDate=...&endDate=...&filter=all&search=...&page=1&limit=5
router.get('/logs', CampaignController.getCallLogs);

// 3. Call Status Chart API (Pie Chart)
// GET /api/campaign/charts/status?startDate=...&endDate=...
router.get('/charts/status', CampaignController.getCallStatusChart);

// 4. Frequent Problems Chart API (Bar Chart)
// GET /api/campaign/charts/problems?startDate=...&endDate=...
router.get('/charts/problems', CampaignController.getFrequentProblemsChart);

export default router;