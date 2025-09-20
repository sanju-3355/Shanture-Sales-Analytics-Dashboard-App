// routes/data.js
const express = require("express");
const Customer = require("../models/Customer");
const Product = require("../models/Product");
const Sale = require("../models/Sale");

const router = express.Router();

// Create customer
router.post("/customers", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all customers
router.get("/customers", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create product
router.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Create Sale
router.post("/sales", async (req, res) => {
  try {
    const { customerId, productId, quantity } = req.body;

    if (!customerId || !productId || !quantity) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const sale = new Sale({ customerId, productId, quantity });
    await sale.save();

    res.json(sale);
  } catch (err) {
    console.error("❌ Error creating sale:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Get all sales
router.get("/sales", async (req, res) => {
  try {
    const sales = await Sale.find().populate("customerId").populate("productId");
    res.json(sales);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

