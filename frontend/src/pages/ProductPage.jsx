/**
 * The UI is built using JavaScript with the React framework.
 * It also uses JSX, which is a syntax extension for JavaScript commonly used with React.
 * Styling is handled using CSS.
 */

import React from "react";
import "../styles/ProductPage.css";

const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    status: "Active",
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "Clothing",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    category: "Accessories",
    status: "Active",
  },
];

const ProductPage = () => {
  return (
    <div className="product-page">
      <h1 className="page-title">Product Page</h1>

      {/* Product Table */}
      <div className="table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Name</th>
              <th>Category</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="product-icon">📦</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>
                  <span
                    className={`status ${
                      product.status === "Active"
                        ? "status-active"
                        : "status-inactive"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product Management Section */}
      <h2 className="section-title">Product Management</h2>

      <div className="card-grid">
        <div className="action-card">➕ Add Product</div>
        <div className="action-card">📁 Categories</div>
        <div className="action-card">📦 Inventory</div>
        <div className="action-card">⚙️ Settings</div>
      </div>
    </div>
  );
};

export default ProductPage;
