import { useState } from "react";
import DataTable from "./DataTable";

const BASE_COLUMNS = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "address", label: "Address" },
];

const STORE_COLUMNS = [...BASE_COLUMNS, { key: "rating", label: "Avg Rating" }];

const USER_COLUMNS = [
  ...BASE_COLUMNS,
  { key: "role", label: "Role" },
  { key: "storeName", label: "Store", sortable: false },
  { key: "rating", label: "Store Rating", sortable: false },
];

function RecordsPanel() {
  const [tab, setTab] = useState("stores");
  const isUsers = tab === "users";

  return (
    <div className="records-panel">
      <div className="records-tabs">
        <button type="button" onClick={() => setTab("stores")} disabled={!isUsers}>Stores</button>
        <button type="button" onClick={() => setTab("users")} disabled={isUsers}>Users</button>
      </div>

      {/* key resets filters when the tab changes */}
      <DataTable
        key={tab}
        resource={tab}
        columns={isUsers ? USER_COLUMNS : STORE_COLUMNS}
        showRoleFilter={isUsers}
      />
    </div>
  );
}

export default RecordsPanel;