import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Perform logout actions, e.g., clear token from localStorage
    localStorage.removeItem('token');
    // Redirect to login page after logout
    navigate('/login');
  }, [navigate]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Logging out...</h1>
      <p>You are being logged out and redirected to the login page.</p>
    </div>
  );
}

export default LogoutPage;