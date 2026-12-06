import { Link } from "react-router-dom";
import "./forms/AdminForms.css";

function AddOptions() {
  return (
    <div className="add-options">
      <Link to="/admin/add-user">Add Normal User</Link>
      <Link to="/admin/add-store">Add Store</Link>
      <Link to="/admin/add-admin">Add Admin</Link>
    </div>
  );
}

export default AddOptions;