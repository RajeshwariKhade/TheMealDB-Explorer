import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleClick = () => {
    onSearch(query);
    setQuery(""); // optional: clear input after search
  };

  return (
    <div className="search-bar">
      <input 
        type="text"
        placeholder="Search meal..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleClick}>Search</button>
    </div>
  );
}
