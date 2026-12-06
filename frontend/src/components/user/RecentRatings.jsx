function RecentRatings({ ratings }) {
  return (
    <section className="details-card">
      <h2>Latest Ratings</h2>

      {ratings.length === 0 && <p>No ratings yet. Be the first one!</p>}

      <ul className="recent-list">
        {ratings.map((item) => (
          <li key={item.id}>
            <strong>{item.userName}</strong>
            <span className="recent-stars">{"★".repeat(item.rating)}</span>
            <small>{new Date(item.ratedAt).toLocaleDateString("en-IN")}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RecentRatings;