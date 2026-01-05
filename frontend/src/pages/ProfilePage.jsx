import React from "react";
import "../styles/ProfilePage.css";

function ProfilePage() {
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
        <div className="option">
          <span className="icon">✏️</span>
          <p>Edit Profile</p>
        </div>

        <div className="option">
          <span className="icon">⚙️</span>
          <p>Account Settings</p>
        </div>

        <div className="option">
          <span className="icon">🛡️</span>
          <p>Privacy Settings</p>
        </div>

        <div className="option">
          <span className="icon">⏻</span>
          <p>Logout</p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
