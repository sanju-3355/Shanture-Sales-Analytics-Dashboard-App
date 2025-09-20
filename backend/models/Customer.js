const mongoose = require('mongoose');


const customerSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String },
region: { type: String, required: true },
type: { type: String, enum: ['Individual', 'Business'], default: 'Individual' }
});


module.exports = mongoose.model('Customer', customerSchema);