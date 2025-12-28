import React from 'react';
import '../styles/ProductPage.css'; // Import the CSS file

function ProductPage() {
  const products = [
    { id: 1, name: 'Product A', category: 'Electronics', status: 'Active', rating: 4.5, logo: 'placeholder_logo_A.png' },
    { id: 2, name: 'Product B', category: 'Apparel', status: 'Inactive', rating: 3.8, logo: 'placeholder_logo_B.png' },
    { id: 3, name: 'Product C', category: 'Home Goods', status: 'Active', rating: 4.9, logo: 'placeholder_logo_C.png' },
  ];

  return (
    <div className="product-page-container">
      <h1>Product Page</h1>

      {/* Product Ratings Table */}
      <section className="product-ratings-section">
        <h2>Product Ratings</h2>
        <table className="product-table">
          <thead>
            <tr>
              <th>Logo</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>
                  <img src={product.logo} alt={`${product.name} logo`} className="product-logo" />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td className={product.status === 'Active' ? 'status-active' : 'status-inactive'}>{product.status}</td>
                <td>{product.rating} ★</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Product Management Section */}
      <section className="product-management-section">
        <h2>Product Management</h2>
        <div className="management-buttons">
          <button>Add/Product</button>
          <button>Category</button>
          <button>Inventory</button>
          <button>Settings</button>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;