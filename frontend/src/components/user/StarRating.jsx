function StarRating({ value, onSelect }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => {
        let className = "star";
        if (star <= value) {
          className = "star star-filled";
        }

        return (
          <button key={star} type="button" className={className}
            onClick={() => onSelect(star)} aria-label={`Rate ${star} out of 5`}>
            ★
          </button>
        );
      })}
    </div>
  );
}

export default StarRating;