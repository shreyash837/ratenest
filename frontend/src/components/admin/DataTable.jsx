import { useEffect, useState } from "react";
import "./DataTable.css";

const API_URL = "http://localhost:5000/api/admin";

function DataTable({ resource, columns, showRoleFilter }) {
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ sortBy: "name", order: "asc" });
  const [error, setError] = useState("");

  useEffect(() => {
    let isOutdated = false; // ignore responses from older requests

    async function loadRows() {
      try {
        const params = new URLSearchParams({ ...filters, ...sort });
        const response = await fetch(`${API_URL}/${resource}?${params}`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        if (!isOutdated) {
          setRows(data);
          setError("");
        }
      } catch {
        if (!isOutdated) {
          setError("We couldn't load the records. Please try again.");
        }
      }
    }

    loadRows();
    return () => {
      isOutdated = true;
    };
  }, [resource, filters, sort]);

  const handleFilter = (e) => {
    e.preventDefault();
    setFilters(Object.fromEntries(new FormData(e.target)));
  };

  const handleSort = (key) => {
    let order = "asc";
    if (sort.sortBy === key && sort.order === "asc") {
      order = "desc";
    }
    setSort({ sortBy: key, order });
  };

  return (
    <div>
      <form className="filter-form" onSubmit={handleFilter} onReset={() => setFilters({})}>
        <input name="name" placeholder="Name" />
        <input name="email" placeholder="Email" />
        <input name="address" placeholder="Address" />
        {showRoleFilter && (
          <select name="role">
            <option value="">All roles</option>
            <option value="ADMIN">Admin</option>
            <option value="USER">Normal User</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
        )}
        <button type="submit">Apply</button>
        <button type="reset">Clear</button>
      </form>

      {error && <p>{error}</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>
                  {column.sortable === false ? (
                    column.label
                  ) : (
                    <button type="button" onClick={() => handleSort(column.key)}>
                      {column.label} ↕
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.key}>{row[column.key] ?? "-"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p>No records found.</p>}
      </div>
    </div>
  );
}

export default DataTable;