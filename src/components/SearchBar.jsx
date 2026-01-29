import { IoSearchSharp } from "react-icons/io5";
import { useState } from "react";
import PropTypes from "prop-types";

function SearchBar({ setQuery }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // prevent empty search ✅ (CORRECT PLACE)
    if (!input.trim()) return;

    setQuery(input);
  };

  return (
    <div className="max-w-full mx-auto flex flex-col items-center">
      <div className="flex flex-col items-center mt-8">
        <h1 className="text-4xl font-bold">Movie Explorer</h1>
        <p className="font-light mt-3 mb-6">
          Discover your next favorite movie
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl mx-auto mb-10 flex gap-2"
      >
        <input
          type="text"
          placeholder="Search movies like Inception, Avatar..."
          className="border rounded-md w-full px-3 py-2 h-10"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="submit"
          className="flex items-center rounded-md px-4 py-2 bg-black font-bold text-white hover:bg-gray-800 transition"
        >
          <IoSearchSharp className="w-5 h-5 mr-1" />
          Search
        </button>
      </form>
    </div>
  );
}

SearchBar.propTypes = {
  setQuery: PropTypes.func.isRequired,
};

export default SearchBar;
