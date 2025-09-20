const mongoose = require('mongoose');


const saleSchema = new mongoose.Schema({
orderId: { type: String, required: true },
product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
quantity: { type: Number, required: true },
unitPrice: { type: Number, required: true },
totalRevenue: { type: Number, required: true },
region: { type: String, required: true },
category: { type: String },
reportDate: { type: Date, required: true },
customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
});


// Index for efficient date-range queries
saleSchema.index({ reportDate: 1 });


module.exports = mongoose.model('Sale', saleSchema);