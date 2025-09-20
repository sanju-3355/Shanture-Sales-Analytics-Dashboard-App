import React from 'react';

export default function TopProductsTable({ items }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
            <th style={{ padding: '8px' }}>Product</th>
            <th style={{ padding: '8px' }}>Category</th>
            <th style={{ padding: '8px', textAlign: 'center' }}>Total Quantity</th>
            <th style={{ padding: '8px', textAlign: 'center' }}>Total Revenue</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '8px' }}>{p.productName}</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{p.category}</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{p.totalQuantity}</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{Number(p.totalRevenue).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
