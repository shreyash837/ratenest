import { Link } from "react-router-dom";
import storeIcon from "../../assets/grocery-store.png";
import "./StoreCard.css";

function StoreCard({ store }) {
  let average = "No ratings yet";
  if (store.averageRating !== null) {
    average = `${store.averageRating.toFixed(1)} / 5`;
  }

  let yourRating = "Not rated yet";
  let buttonText = "Give Rating";
  if (store.userRating !== null) {
    yourRating = `${store.userRating} / 5`;
    buttonText = "Modify Rating";
  }

  return (
    <Link to={`/stores/${store.id}`} className="store-card">
      <img src={storeIcon} alt="" />

      <div className="store-card-info">
        <h2>{store.name}</h2>
        <p>{store.address}</p>
        <p>⭐ Overall: {average} | Your rating: {yourRating}</p>
      </div>

      <span className="store-card-button">{buttonText}</span>
    </Link>
  );
}

export default StoreCard;