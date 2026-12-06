import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../common/Navbar.css";

function UserNavbar() {
  const { logout } = useAuth();

  return (
    <nav className="navbar navbar-static">
      <Link to="/" className="navbar-brand">RateNest</Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/userPanel">User Panel</Link>
        <button type="button" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default UserNavbar;