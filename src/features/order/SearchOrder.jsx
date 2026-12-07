import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="🔍 Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-40 rounded-full bg-stone-100 px-4 py-2 text-sm text-stone-800 transition-all duration-300 placeholder:text-stone-400 focus:w-48 focus:bg-white focus:outline-none focus:ring focus:ring-yellow-300/60 sm:w-64 sm:focus:w-72"
      />
    </form>
  );
}

export default SearchOrder;
