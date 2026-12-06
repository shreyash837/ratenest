import AdminNavbar from "../components/admin/AdminNavbar";
import MainInfoPanel from "../components/admin/MainInfoPanel";
import "./AdminPanel.css";
import RecordsPanel from "../components/admin/RecordsPanel";
import AddOptions from "../components/admin/AddOptions";


function AdminPanel() {
  return (
    <div className="admin-panel">
      <AdminNavbar />
      <MainInfoPanel />

     <section id="add-section" className="admin-section">
  <h2>Add Users and Stores</h2>
  <AddOptions />
</section>

   
<section id="show-section" className="admin-section">
  <h2>View Users and Stores</h2>
  <RecordsPanel />
</section>
    </div>
  );
}

export default AdminPanel;