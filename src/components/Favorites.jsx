import { useEffect, useState } from "react";
import { getFavorites } from "../utils/favorites";
import { useNavigate } from "react-router-dom";

const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

function Favorites() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setMovies(getFavorites());
  }, []);

  if (movies.length === 0) {
    return <p className="text-center mt-10">No favorites yet ❤️</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Favorites</h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="w-60 cursor-pointer shadow-lg rounded-lg"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <img
              src={`${imageBaseUrl}${movie.poster_path}`}
              alt={movie.title}
              className="rounded-t-lg"
            />
            <div className="p-3">
              <h3 className="font-bold">{movie.title}</h3>
              <p>⭐ {movie.vote_average}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
