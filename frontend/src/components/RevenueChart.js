import React from 'react';
import ReactECharts from 'echarts-for-react';

export default function RevenueChart({ data }) {
  // Ensure data is sorted chronologically
  const sorted = [...(data || [])].sort((a, b) => (a.year - b.year) || (a.month - b.month));
  const months = sorted.map(d => `${d.month}/${d.year}`);
  const revenues = sorted.map(d => d.totalRevenue);

  const option = {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: months },
    yAxis: { type: 'value' },
    series: [
      {
        name: 'Revenue',
        type: 'bar',
        data: revenues
      }
    ],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }
  };

  return <ReactECharts option={option} style={{ height: 350 }} />;
}
