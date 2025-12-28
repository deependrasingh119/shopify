import React from 'react';

function ProductAnalytics() {
  const topSelling = [
    { name: 'Product A', sales: 150, revenue: '$4,500' },
    { name: 'Product B', sales: 120, revenue: '$3,600' },
    { name: 'Product C', sales: 100, revenue: '$2,000' },
  ];

  const topDemanded = [
    { name: 'Product X', demand: 200 },
    { name: 'Product Y', demand: 180 },
    { name: 'Product Z', demand: 160 },
  ];

  return (
    <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginTop: '2rem' }}>
      <h3>Product Analytics</h3>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <h4>Top Selling Products</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Sales</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topSelling.map((product, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem' }}>{product.name}</td>
                  <td style={{ padding: '0.5rem' }}>{product.sales}</td>
                  <td style={{ padding: '0.5rem' }}>{product.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ flex: 1 }}>
          <h4>Top Demanded Products</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Demand</th>
              </tr>
            </thead>
            <tbody>
              {topDemanded.map((product, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem' }}>{product.name}</td>
                  <td style={{ padding: '0.5rem' }}>{product.demand}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProductAnalytics;