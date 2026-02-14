import React, { useRef, useState } from "react";

function Search({ onSearch }) {
    const [input, setInput] = useState("");
    const debounce = useRef();
  
    const handleChange = (e) => {
      setInput(e.target.value);
      clearTimeout(debounce.current);
      debounce.current = setTimeout(() => {
        onSearch(e.target.value);
      }, 350);
    };
  
    return (
      <input
        className="border rounded px-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-base"
        placeholder="Search students..."
        value={input}
        type="search"
        onChange={handleChange}
      />
    );
  }
  export default Search