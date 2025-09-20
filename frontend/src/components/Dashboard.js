import React, { useState, useEffect } from "react";
import api from "../services/api";
import DateRangePicker from "./DateRangePicker";
import MetricCard from "./MetricCard";
import RevenueChart from "./RevenueChart";
import TopProductsTable from "./TopProductsTable";
import ReportsHistory from "./ReportsHistory";
import { io } from "socket.io-client";
import "../styles/Dashboard.css";
import DataEntryForm from "./DataEntryForm";

export default function Dashboard() {
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 3);
    return d;
  });
  const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetchReport(false);
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const socket = io(process.env.REACT_APP_API_URL || "http://localhost:5000");
    socket.on("reportCreated", (r) => {
      console.log("New report created", r);
    });
    return () => socket.disconnect();
  }, []);

  const fetchReport = async (save = false) => {
    try {
      setLoading(true);
      const start = startDate.toISOString();
      const end = endDate.toISOString();
      const res = await api.get(
        `/report?startDate=${start}&endDate=${end}&save=${save}`
      );
      setReport(res.data);
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("Error loading report");
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      const [custRes, prodRes, salesRes] = await Promise.all([
        api.get("/data/customers"),
        api.get("/data/products"),
        api.get("/data/sales"),
      ]);
      setCustomers(custRes.data);
      setProducts(prodRes.data);
      setSales(salesRes.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching dashboard data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFormClose = () => {
    setShowForm(false);
    fetchData();
  };


  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">📊 Sales Analytics Dashboard</h1>

      <div className="dashboard-controls">
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
        />
        <div>
          <button className="create-btn" onClick={() => setShowForm(true)}>
            Create
          </button>
          <button className="buttons refresh" onClick={() => fetchReport(false)}>Refresh</button>
          <button className="buttons save" onClick={() => fetchReport(true)}>Run & Save Report</button>
        </div>
      </div>
      
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={handleFormClose}>
              ✖
            </button>
            <DataEntryForm onSuccess={handleFormClose} />
          </div>
        </div>
      )}

      {loading && <p>Loading...</p>}

      <div className="data-section">
        <h3>📌 Customers</h3>
{customers.length > 0 ? (
  <ul>
    {customers.map((c, index) => (
      <li key={c._id || index}>
        {c.name} ({c.region})
      </li>
    ))}
  </ul>
) : (
  <p>No customers yet</p>
)}

{/* Products */}
<h3>📦 Products</h3>
{products.length > 0 ? (
  <ul>
    {products.map((p, index) => (
      <li key={p._id || index}>
        {p.name} – ₹{p.price}
      </li>
    ))}
  </ul>
) : (
  <p>No products yet</p>
)}

{/* Sales */}
<h3>💰 Sales</h3>
{sales.length > 0 ? (
  <ul>
    {sales.map((s, index) => (
      <li key={s._id || index}>
        Customer {s.customerId} bought Product {s.productId} (Qty: {s.quantity})
      </li>
    ))}
  </ul>
) : (
  <p>No sales yet</p>
)}
      </div>

      {report && (
        <div className="dashboard-content">
          <div className="metrics-grid">
            <MetricCard
              title="Total Revenue"
              value={`₹ ${Number(report.totalRevenue).toFixed(2)}`}
            />
            <MetricCard
              title="Avg Order Value"
              value={`₹ ${Number(report.avgOrderValue).toFixed(2)}`}
            />
            <MetricCard title="Total Orders" value={report.totalOrders} />
          </div>

          <div className="charts-grid">
            <RevenueChart data={report.revenueByMonth || []} />
            <div>
              <h3>🔥 Top Products</h3>
              <TopProductsTable items={report.topProducts || []} />
            </div>
          </div>

          <div className="region-stats">
            <h3>🌍 Region Stats</h3>
            <pre>{JSON.stringify(report.regionStats, null, 2)}</pre>
          </div>

          <ReportsHistory />
        </div>
      )}
    </div>
  );
}
