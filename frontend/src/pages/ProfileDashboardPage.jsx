import React from 'react';
import { Link } from 'react-router-dom';

function ProfileDashboardPage() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Profile Dashboard</h1>
      <p>Welcome to your profile management area. Select an option below:</p>
      <nav style={{ marginTop: '2rem' }}>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ margin: '1rem 0' }}>
            <Link to="/profile/edit" style={{ textDecoration: 'none', color: '#007bff', fontSize: '1.2rem' }}>Add/Edit Profile</Link>
          </li>
          <li style={{ margin: '1rem 0' }}>
            <Link to="/profile/settings" style={{ textDecoration: 'none', color: '#007bff', fontSize: '1.2rem' }}>Account Settings</Link>
          </li>
          <li style={{ margin: '1rem 0' }}>
            <Link to="/profile/privacy" style={{ textDecoration: 'none', color: '#007bff', fontSize: '1.2rem' }}>Privacy Settings</Link>
          </li>
          <li style={{ margin: '1rem 0' }}>
            <Link to="/logout" style={{ textDecoration: 'none', color: '#dc3545', fontSize: '1.2rem' }}>Logout</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default ProfileDashboardPage;