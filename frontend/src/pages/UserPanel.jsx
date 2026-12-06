import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChangePasswordForm from "../components/common/ChangePasswordForm";
import UserNavbar from "../components/user/UserNavbar";
import "./UserPanel.css";

const PROFILE_URL = "http://localhost:5000/api/auth/profile";

function UserPanel() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(PROFILE_URL, { credentials: "include" });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setProfile(await response.json());
      } catch {
        setError("We couldn't load your profile. Please try again.");
      }
    }

    loadProfile();
  }, []);

  let toggleText = "Change Password";
  if (showPasswordForm) {
    toggleText = "Close";
  }

  return (
    <div className="user-panel">
      <UserNavbar />

      {error && <p role="alert">{error}</p>}
      {!profile && !error && <p>Loading profile...</p>}

      {profile && (
  <section className="profile-section">
    <h1>My Profile</h1>

    <div className="detail-grid">
      <div className="detail-card peach">
        <span className="detail-label">Name</span>
        <p className="detail-value">{profile.name}</p>
      </div>
      <div className="detail-card blue">
        <span className="detail-label">Email</span>
        <p className="detail-value">{profile.email}</p>
      </div>
      <div className="detail-card yellow">
        <span className="detail-label">Address</span>
        <p className="detail-value">{profile.address}</p>
      </div>
    </div>

    <div className="profile-actions">
      <Link to="/stores">Browse Stores</Link>
      <button type="button" onClick={() => setShowPasswordForm(!showPasswordForm)}>
        {toggleText}
      </button>
    </div>
  </section>
)}

      {showPasswordForm && <ChangePasswordForm />}
    </div>
  );
}

export default UserPanel;