import { useAuth } from "../../context/AuthContext";
import "./AdminNavbar.css";

function AdminNavbar() {
  const { logout } = useAuth();

  return (
    <nav className="admin-navbar">
      <span className="admin-navbar-brand">Store Ratings</span>

      <div className="admin-navbar-links">
        <a href="#add-section">Add</a>
        <a href="#show-section">Show</a>
        <button type="button" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default AdminNavbar;