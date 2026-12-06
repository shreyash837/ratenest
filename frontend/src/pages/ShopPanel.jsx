import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChangePasswordForm from "../components/common/ChangePasswordForm";
import { useAuth } from "../context/AuthContext";
import "../components/common/Navbar.css";
import "./ShopPanel.css";

const DASHBOARD_URL = "http://localhost:5000/api/owner/dashboard";

const SORTERS = {
  nameAsc: (a, b) => a.name.localeCompare(b.name),
  nameDesc: (a, b) => b.name.localeCompare(a.name),
  ratingDesc: (a, b) => b.rating - a.rating,
  ratingAsc: (a, b) => a.rating - b.rating,
};

function ShopPanel() {
  const { logout } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [sort, setSort] = useState("nameAsc");
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch(DASHBOARD_URL, { credentials: "include" });
        const body = await response.json();

        if (!response.ok) {
          throw new Error(body.message);
        }

        setData(body);
      } catch (requestError) {
        setError(requestError.message || "We couldn't load your shop.");
      }
    }

    loadDashboard();
  }, []);

  let content = <p>Loading shop...</p>;

  if (error) {
    content = <p role="alert">{error}</p>;
  } else if (data) {
    const { shop, raters } = data;
    const sortedRaters = [...raters].sort(SORTERS[sort]);

    let average = "No ratings yet";
    if (shop.averageRating !== null) {
      average = `${shop.averageRating.toFixed(1)} / 5`;
    }

    content = (
      <>
        {/* <section className="shop-card">
          <h1>{shop.shopName}</h1>
          <p><strong>Shop email:</strong> {shop.shopEmail}</p>
          <p><strong>Shop address:</strong> {shop.shopAddress}</p>
          <p><strong>Owner:</strong> {shop.ownerName}</p>
          <p><strong>Owner email:</strong> {shop.ownerEmail}</p>
          <p><strong>Owner address:</strong> {shop.ownerAddress}</p>
        </section> */}
        <section className="shop-section">
  <h1>{shop.shopName}</h1>

  <h2 className="detail-heading">Shop Details</h2>
  <div className="detail-grid">
    <div className="detail-card peach">
      <span className="detail-label">Shop Email</span>
      <p className="detail-value">{shop.shopEmail}</p>
    </div>
    <div className="detail-card peach">
      <span className="detail-label">Shop Address</span>
      <p className="detail-value">{shop.shopAddress}</p>
    </div>
  </div>

  <h2 className="detail-heading">Owner Details</h2>
  <div className="detail-grid">
    <div className="detail-card blue">
      <span className="detail-label">Owner Name</span>
      <p className="detail-value">{shop.ownerName}</p>
    </div>
    <div className="detail-card blue">
      <span className="detail-label">Owner Email</span>
      <p className="detail-value">{shop.ownerEmail}</p>
    </div>
    <div className="detail-card blue">
      <span className="detail-label">Owner Address</span>
      <p className="detail-value">{shop.ownerAddress}</p>
    </div>
  </div>
</section>

        <div className="shop-stats">
          <div className="shop-card"><p>Total Ratings</p><h2>{shop.totalRatings}</h2></div>
          <div className="shop-card"><p>Average Rating</p><h2>{average}</h2></div>
        </div>

        <div className="shop-toolbar">
          <h2>Customer Ratings</h2>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="nameAsc">Name A to Z</option>
            <option value="nameDesc">Name Z to A</option>
            <option value="ratingDesc">Rating high to low</option>
            <option value="ratingAsc">Rating low to high</option>
          </select>
        </div>

        {sortedRaters.length === 0 && <p>No one has rated your shop yet.</p>}

        <div className="rater-list">
          {sortedRaters.map((rater) => (
            <div key={rater.id} className="shop-card rater-card">
              <strong>{rater.name}</strong>
              <span>⭐ {rater.rating} / 5</span>
            </div>
          ))}
        </div>
      </>
    );
  }

  let toggleText = "Change Password";
  if (showPasswordForm) {
    toggleText = "Close";
  }

  return (
    <div className="shop-panel">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">RateNest</Link>
        <div className="navbar-links">
          <button type="button" onClick={() => setShowPasswordForm(!showPasswordForm)}>
            {toggleText}
          </button>
          <button type="button" onClick={logout}>Logout</button>
        </div>
      </nav>

      {showPasswordForm && <ChangePasswordForm />}
      {content}
    </div>
  );
}

export default ShopPanel;