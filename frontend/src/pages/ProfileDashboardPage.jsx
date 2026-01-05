import React from "react";
import { Link } from "react-router-dom";
import "../styles/ProfilePage.css";

// A new component to remove link styling
const StyledLink = ({ to, children }) => (
  <Link to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
    {children}
  </Link>
);

function ProfileDashboardPage() {
  return (
    <div className="container">
      <h1 className="title">Profile Page</h1>

      <div className="profile-card">
        <div className="avatar">
          <div className="avatar-inner"></div>
        </div>

        <div className="profile-details">
          <h2>John Doe</h2>
          <p className="email">johndoe@email.com</p>
          <p className="position">Position: Manager</p>
        </div>
      </div>

      <h2 className="section-title">Profile Options</h2>

      <div className="options">
        <StyledLink to="/profile/edit">
          <div className="option">
            <span className="icon">✏️</span>
            <p>Edit Profile</p>
          </div>
        </StyledLink>

        <StyledLink to="/profile/settings">
          <div className="option">
            <span className="icon">⚙️</span>
            <p>Account Settings</p>
          </div>
        </StyledLink>

        <StyledLink to="/profile/privacy">
          <div className="option">
            <span className="icon">🛡️</span>
            <p>Privacy Settings</p>
          </div>
        </StyledLink>

        <StyledLink to="/logout">
          <div className="option">
            <span className="icon">⏻</span>
            <p>Logout</p>
          </div>
        </StyledLink>
      </div>
    </div>
  );
}

export default ProfileDashboardPage;
