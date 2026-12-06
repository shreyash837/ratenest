import { useEffect, useState } from "react";
import StoreCard from "../components/user/StoreCard";
import UserNavbar from "../components/user/UserNavbar";
import "./StoresPage.css";

const STORES_URL = "http://localhost:5000/api/stores";

function StoresPage() {
  const [stores, setStores] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name_asc");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStores() {
      try {
        const params = new URLSearchParams({ search, sort });
        const response = await fetch(`${STORES_URL}?${params}`, {
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setStores(await response.json());
        setError("");
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError("We couldn't load the stores. Please try again.");
        }
      }
    }

    // Wait until the user pauses typing
    const timer = setTimeout(loadStores, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, sort]);

  return (
    <div className="stores-page">
      <UserNavbar />

      <div className="stores-toolbar">
        <input
          type="search"
          placeholder="Search by store name or address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name_asc">Name A to Z</option>
          <option value="name_desc">Name Z to A</option>
          <option value="rating_desc">Highest rating</option>
        </select>
      </div>

      {error && <p role="alert">{error}</p>}
      {!stores && !error && <p>Loading stores...</p>}
      {stores && stores.length === 0 && <p>No stores found.</p>}

      <div className="store-list">
        {stores && stores.map((store) => <StoreCard key={store.id} store={store} />)}
      </div>
    </div>
  );
}

export default StoresPage;