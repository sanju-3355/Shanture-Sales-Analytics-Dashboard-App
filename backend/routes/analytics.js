const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

module.exports = (io) => {
  router.get('/report', async (req, res) => analyticsController.runFullReport(req, res, io));

  router.get('/top-products', async (req, res) => {
    const { startDate, endDate, limit } = req.query;
    if (!startDate || !endDate) return res.status(400).json({ error: 'Dates required' });
    const data = await analyticsController.getTopProducts(startDate, endDate, parseInt(limit || 5));
    res.json(data);
  });

  router.get('/top-customers', async (req, res) => {
    const { startDate, endDate, limit } = req.query;
    if (!startDate || !endDate) return res.status(400).json({ error: 'Dates required' });
    const data = await analyticsController.getTopCustomers(startDate, endDate, parseInt(limit || 5));
    res.json(data);
  });

  return router;
};
