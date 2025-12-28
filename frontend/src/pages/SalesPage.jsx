import React from 'react';

function SalesPage() {
  // Placeholder data - in a real app, this would come from an API
  const totalRevenue = 123456.78;
  const totalSales = 789;
  const newCustomers = 123;

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh',
      fontFamily: 'Inter, Arial, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2.5rem', fontSize: '2.8rem', fontWeight: '800', color: '#2c3e50' }}>Sales Dashboard</h1>

      {/* Total Revenue Section */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
        marginBottom: '2rem',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          backgroundColor: '#28a745',
          color: 'white',
          padding: '0.3rem 0.8rem',
          borderRadius: '5px',
          fontSize: '0.8rem'
        }}>
          New Milestone!
        </div>
        <h2 style={{ fontSize: '1.8rem', color: '#555', marginBottom: '1rem' }}>Total Revenue</h2>
        <p style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#28a745', margin: '0' }}>
          ${totalRevenue.toLocaleString()}
        </p>
        <p style={{ color: '#6c757d', marginTop: '0.5rem' }}>As of today</p>
      </div>

      {/* Total Sales and New Customers in a horizontal line */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Total Sales Section */}
        <div style={{
          flex: 1,
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          textAlign: 'center'
        }}>
          <h3 style={{ fontSize: '1.5rem', color: '#555', marginBottom: '0.8rem' }}>Total Sales</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#007bff', margin: '0' }}>
            {totalSales.toLocaleString()}
          </p>
        </div>

        {/* New Customers Section */}
        <div style={{
          flex: 1,
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          textAlign: 'center'
        }}>
          <h3 style={{ fontSize: '1.5rem', color: '#555', marginBottom: '0.8rem' }}>New Customers</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ffc107', margin: '0' }}>
            {newCustomers.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Dedicated Section for Sales Report Analytics */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
        marginBottom: '2rem'
      }}>
        <h2 style={{ fontSize: '1.8rem', color: '#2c3e50', marginBottom: '1.5rem' }}>Sales Report Analytics</h2>
        <div style={{
          height: '300px',
          backgroundColor: '#e9ecef',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#6c757d',
          fontSize: '1.2rem'
        }}>
          <p>Sales Chart/Graph Placeholder</p>
        </div>
        <p style={{ color: '#555', marginTop: '1.5rem' }}>Detailed insights into sales performance over time, product categories, and regional distribution will be displayed here.</p>
      </div>

      {/* Dedicated Section for Revenue Report Analytics */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
      }}>
        <h2 style={{ fontSize: '1.8rem', color: '#2c3e50', marginBottom: '1.5rem' }}>Revenue Report Analytics</h2>
        <div style={{
          height: '300px',
          backgroundColor: '#e9ecef',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#6c757d',
          fontSize: '1.2rem'
        }}>
          <p>Revenue Chart/Graph Placeholder</p>
        </div>
        <p style={{ color: '#555', marginTop: '1.5rem' }}>Analysis of revenue streams, growth rates, and profitability metrics will be presented in this section.</p>
      </div>
    </div>
  );
}

export default SalesPage;