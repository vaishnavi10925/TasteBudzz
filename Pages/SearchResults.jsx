import React, { useEffect, useState } from "react";
import SmallRecipeCard from "../ReuseComp/SmallRecipeCard";

function SearchResults() {
  const [recipes, setRecipes] = useState([]);

  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
  }, [query]);

  return (
    <div className="recipes-container">
      <h2 className="recipe-title">Search "{query}"</h2>

      <div className="recipes-grid">
        {recipes.map((item) => (
          <SmallRecipeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
