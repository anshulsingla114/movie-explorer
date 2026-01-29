import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { addFavorite, removeFavorite, isFavorite } from "../utils/favorites";

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

function MovieCards({ query }) {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState(false);


  useEffect(() => {
    if (!apiKey) return;

    const url = query
      ? `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`;

    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results || []);
      })
      .catch(() => {
        setError("Failed to load movies");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  /* ---------- STATES ---------- */

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg font-medium">
        Loading movies...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500 font-medium">
        {error}
      </p>
    );
  }

  if (!loading && movies.length === 0) {
    return (
      <p className="text-center mt-10 text-lg">
        No movies found 🎬
      </p>
    );
  }

  /* ---------- UI ---------- */

  return (
    <div className="flex flex-wrap gap-6 justify-center px-6 pb-10">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="w-72 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
        >
          <img
            onClick={() => navigate(`/movie/${movie.id}`)}
            src={
              movie.poster_path
                ? `${imageBaseUrl}${movie.poster_path}`
                : "https://via.placeholder.com/300x450"
            }
            alt={movie.title}
            className="h-[420px] w-full object-cover cursor-pointer hover:scale-105 transition"
          />

          <div className="p-4">
            <h3 className="font-bold text-lg mb-1">
              {movie.title}
            </h3>

            <p className="text-sm mb-3">
              ⭐ {movie.vote_average?.toFixed(1)}
            </p>

            <button
              onClick={() => {
                if (isFavorite(movie.id)) {
                  removeFavorite(movie.id);
                } else {
                  addFavorite(movie);
                }
                setRefresh(!refresh); // 🔥 force re-render
              }}
              className={`w-full py-2 rounded-md text-white font-semibold transition transform active:scale-95 ${
                isFavorite(movie.id)
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-black hover:bg-gray-800"
              }`}
            >
              {isFavorite(movie.id) ? "Remove ❤️" : "Add ❤️"}
            </button>

          </div>
        </div>
      ))}
    </div>
  );
}

MovieCards.propTypes = {
  query: PropTypes.string,
};

export default MovieCards;
