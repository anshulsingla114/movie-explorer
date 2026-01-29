import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieCards from "./components/MovieCards";

function App() {
  const [query, setQuery] = useState("");

  return (
    <>
      <SearchBar setQuery={setQuery} />
      <MovieCards query={query} />
    </>
  );
}

export default App;
