
import React, { useState, useEffect } from "react";
import { addCustomer, addProduct, addSale, getCustomers, getProducts } from "../services/api";
import "../styles/DataEntryForm.css";

const DataEntryForm = ({ onSuccess }) => {
  const [tab, setTab] = useState("customer");

  const [customer, setCustomer] = useState({ name: "", region: "", type: "" });
  const [product, setProduct] = useState({ name: "", category: "", price: "" });
  const [sale, setSale] = useState({ customerId: "", productId: "", quantity: "" });

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);


  // Fetch customers & products for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const custRes = await getCustomers();
        const prodRes = await getProducts();
        
        setCustomers(custRes.data);
        setProducts(prodRes.data);
        
      } catch (err) {
        console.error("Error fetching customers/products:", err);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (tab === "customer") {
        await addCustomer(customer);
        alert("Customer added!");
      } else if (tab === "product") {
        await addProduct(product);
        alert("Product added!");
      } else if (tab === "sale") {
        await addSale({
          customerId: sale.customerId,
          productId: sale.productId,
          quantity: Number(sale.quantity),
        });
        alert("Sale added!");
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Error submitting form:", err.response?.data || err.message);
      alert("Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="data-entry">
      <div className="tabs">
        <button className={tab === "customer" ? "active" : ""} onClick={() => setTab("customer")}>
          Add Customer
        </button>
        <button className={tab === "product" ? "active" : ""} onClick={() => setTab("product")}>
          Add Product
        </button>
        <button className={tab === "sale" ? "active" : ""} onClick={() => setTab("sale")}>
          Add Sale
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {tab === "customer" && (
          <>
            <input
              type="text"
              placeholder="Name"
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Region"
              value={customer.region}
              onChange={(e) => setCustomer({ ...customer, region: e.target.value })}
              required
            />
            <select
              value={customer.type}
              onChange={(e) => setCustomer({ ...customer, type: e.target.value })}
              required
            >
              <option value="">Select Type</option>
              <option value="Individual">Individual</option>
              <option value="Business">Business</option>
            </select>
          </>
        )}

        {tab === "product" && (
          <>
            <input
              type="text"
              placeholder="Name"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={product.category}
              onChange={(e) => setProduct({ ...product, category: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={product.price}
              onChange={(e) => setProduct({ ...product, price: e.target.value })}
              required
            />
          </>
        )}

        {tab === "sale" && (
          <>
            <select
              value={sale.customerId}
              onChange={(e) => setSale({ ...sale, customerId: e.target.value })}
              required
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.email || c.region})
                </option>
              ))}
            </select>

            <select
              value={sale.productId}
              onChange={(e) => setSale({ ...sale, productId: e.target.value })}
              required
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name} – ₹{p.price}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Quantity"
              value={sale.quantity}
              onChange={(e) => setSale({ ...sale, quantity: e.target.value })}
              required
            />
            
          </>
        )}

        <button type="submit" className="submit-btn">Save</button>
      </form>
    </div>
  );
};

export default DataEntryForm;
