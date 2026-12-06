import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import RecentRatings from "../components/user/RecentRatings";
import StarRating from "../components/user/StarRating";
import UserNavbar from "../components/user/UserNavbar";
import "./StoreDetails.css";

const STORES_URL = "http://localhost:5000/api/stores";

function StoreDetails() {
  const { storeId } = useParams();
  const [details, setDetails] = useState(null);
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    async function loadStore() {
      try {
        const response = await fetch(`${STORES_URL}/${storeId}`, { credentials: "include" });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setDetails(await response.json());
      } catch {
        setMessage("We couldn't load this store. Please try again.");
      }
    }

    loadStore();
  }, [storeId, refreshCount]);

  const submitRating = async (rating) => {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`${STORES_URL}/${storeId}/rating`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setMessage("Your rating has been saved.");
      setRefreshCount((count) => count + 1); // reload average and latest ratings
    } catch {
      setMessage("We couldn't save your rating. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!details) {
    return (
      <div className="details-page">
        <UserNavbar />
        <p>{message || "Loading store..."}</p>
      </div>
    );
  }

  const { store, recentRatings } = details;
  const activeRating = selected || store.userRating || 0;

  let average = "No ratings yet";
  if (store.averageRating !== null) {
    average = `⭐ ${store.averageRating.toFixed(1)} / 5 (${store.totalRatings} ratings)`;
  }

  let buttonText = "Submit Rating";
  if (store.userRating !== null) {
    buttonText = "Update Rating";
  }

  return (
    <div className="details-page">
      <UserNavbar />
      <Link to="/stores" className="back-link">← Back to stores</Link>

      <header className="details-card">
        <h1>{store.name}</h1>
        <p>{store.email}</p>
        <p>{store.address}</p>
        <p>Owner: {store.ownerName}</p>
        <p className="details-average">{average}</p>
      </header>

      <section className="details-card">
        <h2>Your Rating</h2>
        <StarRating value={activeRating} onSelect={setSelected} />
        <button type="button" className="rate-button"
          disabled={saving || activeRating === 0}
          onClick={() => submitRating(activeRating)}>
          {buttonText}
        </button>
        {message && <p role="status">{message}</p>}
      </section>

      <RecentRatings ratings={recentRatings} />
    </div>
  );
}

export default StoreDetails;