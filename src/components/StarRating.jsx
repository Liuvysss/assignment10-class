import { useState } from "react";

export default function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(null);

  function handleKeyDown(e, star) {
    if (e.key === "Enter" || e.key === " ") {
      onChange(star);
    }
  }

  return (
    <div className="stars" role="radiogroup" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= (hover || value);

        return (
          <span
            key={star}
            role="radio"
            tabIndex={0}
            aria-checked={value === star}
            className={`star ${active ? "active" : ""}`}
            onClick={() => onChange(star)}
            onKeyDown={(e) => handleKeyDown(e, star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(null)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}