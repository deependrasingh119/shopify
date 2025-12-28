import React from 'react';

function ProductStock() {
  const products = [
    { id: 1, name: 'Product A', stock: 25, status: 'In Stock' },
    { id: 2, name: 'Product B', stock: 0, status: 'Out of Stock' },
    { id: 3, name: 'Product C', stock: 5, status: 'Low Stock' },
    { id: 4, name: 'Product D', stock: 50, status: 'In Stock' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Stock': return '#28a745';
      case 'Out of Stock': return '#dc3545';
      case 'Low Stock': return '#ffc107';
      default: return '#6c757d';
    }
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginTop: '2rem' }}>
      <h3>Product Stock</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Product Name</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Stock Quantity</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>{product.name}</td>
              <td style={{ padding: '0.5rem' }}>{product.stock}</td>
              <td style={{ padding: '0.5rem' }}>
                <span style={{ color: getStatusColor(product.status), fontWeight: 'bold' }}>{product.status}</span>
              </td>
              <td style={{ padding: '0.5rem' }}>
                <button style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Update</button>
                <button style={{ padding: '0.25rem 0.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Restock</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductStock;