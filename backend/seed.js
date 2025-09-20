
const mongoose = require("mongoose");
const faker = require("faker");
const Customer = require("./models/Customer");
const Product = require("./models/Product");
const Sale = require("./models/Sale");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

async function seed() {
  await Customer.deleteMany();
  await Product.deleteMany();
  await Sale.deleteMany();

  // Create customers
  const customers = [];
  const regions = ["North", "South", "East", "West"];
  for (let i = 0; i < 20; i++) {
    customers.push(new Customer({
      name: faker.name.findName(),
      region: faker.random.arrayElement(regions),
      type: faker.random.arrayElement(["Individual", "Business"]),
    }));
  }
  await Customer.insertMany(customers);

  // Create products
  const products = [];
  const categories = ["Electronics", "Fashion", "Home", "Sports"];
  for (let i = 0; i < 15; i++) {
    products.push(new Product({
      name: faker.commerce.productName(),
      category: faker.random.arrayElement(categories),
      price: faker.commerce.price(50, 1000),
    }));
  }
  await Product.insertMany(products);

  // Create sales
  const sales = [];
  for (let i = 0; i < 200; i++) {
    const customer = faker.random.arrayElement(customers);
    const product = faker.random.arrayElement(products);
    const quantity = faker.datatype.number({ min: 1, max: 10 });
    sales.push(new Sale({
      customer: customer._id,
      product: product._id,
      quantity,
      totalRevenue: product.price * quantity,
      saleDate: faker.date.between("2023-01-01", "2025-09-01"),
    }));
  }
  await Sale.insertMany(sales);

  console.log("Database seeded successfully ✅");
  mongoose.connection.close();
}

seed();
