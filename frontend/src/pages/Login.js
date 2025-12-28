import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authAPI'; // Import the login function

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // New state for error messages
  const [isLoading, setIsLoading] = useState(false); // New state for loading indicator
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(''); // Clear previous errors
    setIsLoading(true); // Set loading state

    const result = await login(email, password);

    if (result.success) {
      console.log('Login successful:', result.user);
      localStorage.setItem('token', result.token); // Store token
      navigate('/'); // Redirect to dashboard
    } else {
      setErrorMessage(result.message); // Display error message from API
    }
    setIsLoading(false); // Reset loading state
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '300px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login to Shopify App</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem' }}>Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          {errorMessage && (
            <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
              {errorMessage}
            </div>
          )}
          <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', opacity: isLoading ? 0.7 : 1 }}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button onClick={() => window.location.href = '/auth/shopify'} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
            Login with Shopify
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;