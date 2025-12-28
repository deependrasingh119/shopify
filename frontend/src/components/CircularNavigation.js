import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

function CircularNavigation() {
  const navItems = [
    { name: 'Profile', icon: '👤', path: '/profile-dashboard' }, // Changed path
    { name: 'Sales', icon: '📈', path: '/sales' },     // Added path
    { name: 'Product', icon: '📦', path: '/product' }, // Added path
    { name: 'AI', icon: '🤖', path: '/ai' },          // Added path
  ];

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '2rem',
      padding: '2rem 0',
      backgroundColor: '#ffffff',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
      borderRadius: '15px 15px 0 0',
      position: 'fixed',
      bottom: '0',
      left: '0',
      right: '0',
      zIndex: '1000'
    }}>
      {navItems.map((item) => (
        <Link to={item.path} key={item.name} style={{ // Use Link component
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          backgroundColor: '#007bff',
          color: 'white',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(0, 123, 255, 0.3)',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          textDecoration: 'none' // Remove underline from link
        }}>
          <span style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>{item.icon}</span>
          <span style={{ fontSize: '0.75rem' }}>{item.name}</span>
        </Link>
      ))}
    </div>
  );
}

export default CircularNavigation;
