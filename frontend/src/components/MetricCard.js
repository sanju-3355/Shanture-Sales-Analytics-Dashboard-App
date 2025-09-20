import React from 'react';
import Paper from '@mui/material/Paper';

export default function MetricCard({ title, value, subtitle }) {
  return (
    <Paper elevation={2} style={{ padding: 16, minWidth: 180 }}>
      <div style={{ fontSize: 12, color: '#666' }}>{title}</div>
      <div style={{ fontSize: 20, fontWeight: 'bold', marginTop: 8 }}>{value}</div>
      {subtitle && <div style={{ fontSize: 12, color: '#999', marginTop: 6 }}>{subtitle}</div>}
    </Paper>
  );
}
