import React from "react";

function Search({search, onSearch}) {
  function handleSubmit(e) {
    e.preventDefault()
    console.log("submitted")
  }
  return (
    <div className="searchbar" onSubmit={handleSubmit}>
      <label htmlFor="search">Search Plants:</label>
      <input
        type="text"
        id="search"
        placeholder="Type a name to search..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <button type="submit">submit</button>
    </div>
  );
}

export default Search;
