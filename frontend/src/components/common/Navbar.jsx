import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { PANEL_BY_ROLE } from "../../utils/roles";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  let panelPath = "/login";
  if (user) {
    panelPath = PANEL_BY_ROLE[user.role];
  }

  // Only guests and normal users can rate stores
  const canRate = !user || user.role === "USER";

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">RateNest</Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        {canRate && <Link to={panelPath}>Give Rating</Link>}
        <Link to={panelPath}>Panel</Link>
        {user ? (
          <button type="button" onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;