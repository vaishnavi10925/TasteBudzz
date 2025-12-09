import React, { useEffect, useState } from "react";

function SearchSuggestions({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    fetch(`https://dummyjson.com/recipes/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => setResults(data.recipes));
  }, [query]);

  if (results.length === 0) return null;

  return (
    <div className="suggestions-box">
      {results.map((item) => (
        <p className="suggestion-item"
          key={item.id}>
          {item.name}
        </p>
      ))}
    </div>
  );
}

export default SearchSuggestions;
