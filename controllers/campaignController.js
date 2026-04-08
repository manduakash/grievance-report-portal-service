import CampaignModel from '../models/campaignModel.js';

const CampaignController = {
    // 1. Get Dashboard Bento Cards Metrics
    getMetrics: async (req, res) => {
        try {
            const { startDate, endDate } = req.query;
            const metrics = await CampaignModel.getMetrics(startDate, endDate);
            
            res.status(200).json({
                success: true,
                data: {
                    total: metrics.TotalCalls || 0,
                    received: metrics.ReceivedCalls || 0,
                    busy: metrics.BusyNumbers || 0,
                    invalid: metrics.InvalidNumbers || 0,
                    complaints: metrics.Complaints || 0
                }
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error fetching metrics', error: error.message });
        }
    },

    // 2. Get Paginated & Filtered Data Table
    getCallLogs: async (req, res) => {
        try {
            const { startDate, endDate, search, filter, page, limit } = req.query;
            
            const pageNum = parseInt(page) || 1;
            const pageSize = parseInt(limit) || 5;
            const offset = (pageNum - 1) * pageSize;

            const tableResult = await CampaignModel.getCallLogs(startDate, endDate, search, filter, pageSize, offset);
            
            res.status(200).json({
                success: true,
                data: {
                    records: tableResult.data,
                    pagination: {
                        currentPage: pageNum,
                        pageSize: pageSize,
                        totalRecords: tableResult.totalRecords,
                        totalPages: Math.ceil(tableResult.totalRecords / pageSize)
                    }
                }
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error fetching call logs', error: error.message });
        }
    },

    // 3. Get Call Status Pie Chart Data
    getCallStatusChart: async (req, res) => {
        try {
            const { startDate, endDate } = req.query;
            const chartData = await CampaignModel.getCallStatusChart(startDate, endDate);
            
            res.status(200).json({ success: true, data: chartData });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error fetching status chart', error: error.message });
        }
    },

    // 4. Get Frequent Problems Bar Chart Data
    getFrequentProblemsChart: async (req, res) => {
        try {
            const { startDate, endDate } = req.query;
            const chartData = await CampaignModel.getFrequentProblemsChart(startDate, endDate);
            
            res.status(200).json({ success: true, data: chartData });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error fetching problems chart', error: error.message });
        }
    }
};

export default CampaignController;