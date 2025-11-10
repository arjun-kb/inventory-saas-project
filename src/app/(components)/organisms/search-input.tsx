"use client"
import  { useState } from "react";

function SearchInput() {
  const [searchValue, setSearchInput] = useState("");
  return (
    <div className="bg-white rounded-full p-1 text-black border focus:outline-none shadow-2xl">
      <input
        value={searchValue}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search Products..."
        className="px-2 focus:outline-none"
      />
    </div>
  );
}

export default SearchInput;
