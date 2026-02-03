import { useState } from "react";

function Rating() {
  const [ratingValue, setRatingValue] = useState(0);

  const stars = ["⭐", "⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐⭐"];
  const labels = ["Bad", "Acceptable", "Good", "Excellent"];

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fff",
      }}
    >
      <h2>Rate our service</h2>

      {}
      <div style={{ fontSize: "50px", marginBottom: "20px", height: "60px" }}>
        {stars[ratingValue]}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
        {labels.map((text, index) => (
          <button
            key={index}
            onClick={() => setRatingValue(index)}
            style={{
              padding: "10px 15px",
              cursor: "pointer",
              border: "1px solid #ccc",
              borderRadius: "5px",
              backgroundColor: ratingValue === index ? "#ffd700" : "#f0f0f0",
              fontWeight: "bold",
            }}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Rating;
