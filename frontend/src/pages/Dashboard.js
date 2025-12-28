import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import AnalysisSection from '../components/AnalysisSection.js';
import CircularNavigation from '../components/CircularNavigation.js';

function Dashboard() {
  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', fontFamily: 'Inter, Arial, sans-serif', padding: '2rem 0 8rem 0' }}>
      {/* Navigation Links */}
      <nav style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <Link to="/" style={{ margin: '0 1rem', textDecoration: 'none', color: '#007bff', fontSize: '1.2rem' }}>Main Dashboard</Link>
        <Link to="/better-reports" style={{ margin: '0 1rem', textDecoration: 'none', color: '#007bff', fontSize: '1.2rem' }}>Better Reports Dashboard</Link>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.8rem', fontWeight: '800', color: '#2c3e50' }}>Shopify Dashboard - Analysis</h1>
        <AnalysisSection />
      </div>
      <CircularNavigation />
    </div>
  );
}

export default Dashboard;