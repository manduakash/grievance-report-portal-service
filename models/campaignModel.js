import db from '../db.js';

const CampaignModel = {
    getMetrics: async (startDate, endDate) => {
        const [rows] = await db.query('CALL sp_GetDashboardMetrics(?, ?)', [startDate || null, endDate || null]);
        return rows[0][0]; 
    },

    getCallLogs: async (startDate, endDate, searchQuery, filterType, limit, offset) => {
        const [rows] = await db.query(
            'CALL sp_GetCallLogs(?, ?, ?, ?, ?, ?)', 
            [startDate || null, endDate || null, searchQuery || null, filterType || 'all', limit, offset]
        );
        const data = rows[0];
        const totalRecords = data.length > 0 ? data[0].TotalRecords : 0;
        return { data, totalRecords };
    },

    getCallStatusChart: async (startDate, endDate) => {
        const [rows] = await db.query('CALL sp_GetCallStatusChart(?, ?)', [startDate || null, endDate || null]);
        return rows[0];
    },

    getFrequentProblemsChart: async (startDate, endDate) => {
        const [rows] = await db.query('CALL sp_GetFrequentProblemsChart(?, ?)', [startDate || null, endDate || null]);
        return rows[0];
    }
};

export default CampaignModel;