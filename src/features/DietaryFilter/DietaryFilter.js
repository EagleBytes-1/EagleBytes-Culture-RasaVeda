import React, { useEffect, useState } from "react";
import api from "../../api";

export default function DietaryFilter() {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState("All");

  const filters = ["All", "Jain", "Vegan", "Sattvic", "Gluten-Free"];

  useEffect(() => {
    api.get("/recipes").then((res) => {
      setRecipes(res.data);
    });
  }, []);

  const filtered =
  selected === "All"
    ? recipes
    : recipes.filter((r) => {
        const text = JSON.stringify(r).toLowerCase();
        return text.includes(selected.toLowerCase());
      });

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Dietary Filter Explorer</h1>
      <p>Multi-select filter bar + reactive recipe grid</p>

      {/* Filter Buttons */}
      <div style={{ margin: "20px 0" }}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setSelected(f)}
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              background: selected === f ? "#FF9933" : "#333",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Recipe List */}
      <div>
        {filtered.length === 0 ? (
          <p>No recipes found</p>
        ) : (
          filtered.map((r, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              🍽 <strong>{r.name}</strong> ({r.region})
            </div>
          ))
        )}
      </div>
    </div>
  );
}