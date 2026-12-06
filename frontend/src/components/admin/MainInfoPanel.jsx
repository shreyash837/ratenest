import { useEffect, useState } from "react";
import storeIcon from "../../assets/grocery-store.png";
import usersIcon from "../../assets/group.png";
import ratingIcon from "../../assets/good-feedback.png";
import "./MainInfoPanel.css";

const DASHBOARD_URL = "http://localhost:5000/api/admin/dashboard";

function MainInfoPanel() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch(DASHBOARD_URL, { credentials: "include" });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        setDashboard(data);
      } catch {
        setError("We couldn't load the dashboard. Please try again.");
      }
    }

    loadDashboard();
  }, []);

  if (error) {
    return <p className="info-message">{error}</p>;
  }

  if (!dashboard) {
    return <p className="info-message">Loading dashboard...</p>;
  }

  const cards = [
    { label: "Total Stores", value: dashboard.totalStores, icon: storeIcon, color: "peach" },
    { label: "Total Users", value: dashboard.totalUsers, icon: usersIcon, color: "blue" },
    { label: "Total Ratings", value: dashboard.totalRatings, icon: ratingIcon, color: "yellow" },
  ];

  return (
    <section className="info-panel">
      <p className="info-role">System Administrator</p>
      <h1 className="info-name">{dashboard.adminName}</h1>

      {cards.map((card) => (
        <div key={card.label} className="info-item">
          <p className="info-label">{card.label}</p>
          <div className={`info-card ${card.color}`}>
            <img src={card.icon} alt="" />
            <span>{card.value}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

export default MainInfoPanel;