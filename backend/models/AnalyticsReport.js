const mongoose = require('mongoose');


const analyticsSchema = new mongoose.Schema({
startDate: Date,
endDate: Date,
generatedAt: { type: Date, default: Date.now },
totalRevenue: Number,
avgOrderValue: Number,
totalOrders: Number,
topProducts: Array,
topCustomers: Array,
regionStats: Array,
categoryStats: Array,
revenueByMonth: Array
});


module.exports = mongoose.model('AnalyticsReport', analyticsSchema);