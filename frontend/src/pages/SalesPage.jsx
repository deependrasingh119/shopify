import React from "react";
import "../styles/SalesPage.css";

function SalesPage() {
  return (
    <div className="container">
      <h1 className="title">Sales Page</h1>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-title">Total Revenue</p>
          <h2 className="stat-value">$156,450</h2>
          <p className="stat-change positive">↑ 5.7%</p>
        </div>

        <div className="stat-card">
          <p className="stat-title">Total Sales</p>
          <h2 className="stat-value">2,410</h2>
          <p className="stat-change negative">↓ 3.2%</p>
        </div>

        <div className="stat-card">
          <p className="stat-title">New Customers</p>
          <h2 className="stat-value">321</h2>
          <p className="stat-change positive">↑ 6.4%</p>
        </div>
      </div>

      {/* Reports Section */}
      <h2 className="section-title">Sales Reports</h2>

      <div className="reports-grid">
        <div className="report-card">
          <div className="report-icon">📊</div>
          <p>Sales Report</p>
        </div>

        <div className="report-card">
          <div className="report-icon">🥧</div>
          <p>Revenue Report</p>
        </div>

        <div className="report-card">
          <div className="report-icon">📈</div>
          <p>Analytics</p>
        </div>
      </div>
    </div>
  );
}

export default SalesPage;
