import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReportsHistory() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/reports`);
        setReports(res.data);
      } catch (err) {
        console.error('Failed to load reports', err);
      }
    };
    load();
  }, []);

  return (
    <div>
      <h3>Saved Reports</h3>
      <ul style={{ paddingLeft: 12 }}>
        {reports.map(r => (
          <li key={r._id}>
            {new Date(r.generatedAt).toLocaleString()} — Revenue: {Number(r.totalRevenue).toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}
