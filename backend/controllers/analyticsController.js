const Sale = require('../models/Sale');
const AnalyticsReport = require('../models/AnalyticsReport');

// Helper: revenue and basic metrics
const aggregateBasicMetrics = async (startDate, endDate) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };

  const revenueResult = await Sale.aggregate([
    { $match: match },
    // count distinct orders: accumulate orderIds into a set
    { $group: { _id: null, totalRevenue: { $sum: '$totalRevenue' }, ordersSet: { $addToSet: '$orderId' } } },
    { $project: { totalRevenue: 1, totalOrders: { $size: '$ordersSet' } } }
  ]);

  const totalRevenue = revenueResult[0]?.totalRevenue || 0;
  const totalOrders = revenueResult[0]?.totalOrders || 0;
  const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

  return { totalRevenue, totalOrders, avgOrderValue };
};

const getTopProducts = async (startDate, endDate, limit = 5) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };
  const agg = await Sale.aggregate([
    { $match: match },
    { $group: { _id: '$product', totalRevenue: { $sum: '$totalRevenue' }, totalQuantity: { $sum: '$quantity' } } },
    { $sort: { totalRevenue: -1 } },
    { $limit: limit },
    { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
    { $unwind: '$product' },
    { $project: { _id: 0, productId: '$_id', productName: '$product.name', category: '$product.category', totalRevenue: 1, totalQuantity: 1 } }
  ]);
  return agg;
};

const getTopCustomers = async (startDate, endDate, limit = 5) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };
  const agg = await Sale.aggregate([
    { $match: match },
    { $group: { _id: '$customer', totalRevenue: { $sum: '$totalRevenue' }, orders: { $addToSet: '$orderId' } } },
    { $project: { totalRevenue: 1, ordersCount: { $size: '$orders' } } },
    { $sort: { totalRevenue: -1 } },
    { $limit: limit },
    { $lookup: { from: 'customers', localField: '_id', foreignField: '_id', as: 'customer' } },
    { $unwind: '$customer' },
    { $project: { _id: 0, customerId: '$_id', customerName: '$customer.name', region: '$customer.region', totalRevenue: 1, ordersCount: 1 } }
  ]);
  return agg;
};

const getRegionStats = async (startDate, endDate) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };
  return Sale.aggregate([
    { $match: match },
    { $group: { _id: '$region', totalRevenue: { $sum: '$totalRevenue' }, salesCount: { $sum: 1 } } },
    { $project: { _id: 0, region: '$_id', totalRevenue: 1, salesCount: 1 } },
    { $sort: { totalRevenue: -1 } }
  ]);
};

const getCategoryStats = async (startDate, endDate) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };
  return Sale.aggregate([
    { $match: match },
    { $group: { _id: '$category', totalRevenue: { $sum: '$totalRevenue' }, salesCount: { $sum: 1 } } },
    { $project: { _id: 0, category: '$_id', totalRevenue: 1, salesCount: 1 } },
    { $sort: { totalRevenue: -1 } }
  ]);
};

const getRevenueByMonth = async (startDate, endDate) => {
  const match = { reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) } };
  const agg = await Sale.aggregate([
    { $match: match },
    {
      $group: {
        _id: { year: { $year: '$reportDate' }, month: { $month: '$reportDate' } },
        totalRevenue: { $sum: '$totalRevenue' }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        totalRevenue: 1
      }
    }
  ]);
  return agg;
};

// Main controller: run aggregations and optionally save a report
const runFullReport = async (req, res, io) => {
  try {
    const { startDate, endDate, save } = req.query;
    if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate required' });

    const basic = await aggregateBasicMetrics(startDate, endDate);
    const topProducts = await getTopProducts(startDate, endDate);
    const topCustomers = await getTopCustomers(startDate, endDate);
    const regionStats = await getRegionStats(startDate, endDate);
    const categoryStats = await getCategoryStats(startDate, endDate);
    const revenueByMonth = await getRevenueByMonth(startDate, endDate);

    const report = {
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalRevenue: basic.totalRevenue,
      avgOrderValue: basic.avgOrderValue,
      totalOrders: basic.totalOrders,
      topProducts,
      topCustomers,
      regionStats,
      categoryStats,
      revenueByMonth
    };

    if (save === 'true') {
      const saved = await AnalyticsReport.create(report);
      if (io) io.emit('reportCreated', saved);
      return res.json(saved);
    }

    return res.json(report);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { runFullReport, getTopProducts, getTopCustomers };
