import React, { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [text, setText] = useState("");
  const [debounced, setDebounced] = useState("");

  // Debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(text);
    }, 500);

    return () => clearTimeout(timer);
  }, [text]);

  // Send debounced value to parent
  useEffect(() => {
    onSearch(debounced);
  }, [debounced]);

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search recipes.."
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}

export default SearchBar;
