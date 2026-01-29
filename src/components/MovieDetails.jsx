import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { addFavorite, removeFavorite, isFavorite } from "../utils/favorites";


const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [refresh, setRefresh] = useState(false);


  useEffect(() => {
    // Movie details
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`)
      .then(res => res.json())
      .then(data => setMovie(data));

    // Cast
    fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apiKey}`)
      .then(res => res.json())
      .then(data => setCast(data.cast.slice(0, 8)));

    // Trailer
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${apiKey}`)
      .then(res => res.json())
      .then(data => {
        const ytTrailer = data.results.find(
          vid => vid.type === "Trailer" && vid.site === "YouTube"
        );
        setTrailer(ytTrailer);
      });
  }, [id]);

  if (!movie) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Poster */}
        <img
          src={`${imageBaseUrl}${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-80 rounded-lg"
        />

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <span className="bg-yellow-400 text-black px-2 py-1 rounded font-bold">
                ⭐ {movie.vote_average}
          </span>

          <p className="mb-2">
            <strong>Genres:</strong>{" "}
            {movie.genres.map(g => g.name).join(", ")}
          </p>

            <button
                onClick={() => {
                    if (isFavorite(movie.id)) {
                    removeFavorite(movie.id);
                    } else {
                    addFavorite({
                        id: movie.id,
                        title: movie.title,
                        poster_path: movie.poster_path,
                        vote_average: movie.vote_average,
                    });
                    }
                    setRefresh(!refresh); // 🔥 force re-render
                }}
                className={`mt-4 px-4 py-2 rounded-md text-white font-semibold transition transform active:scale-95 ${
                    isFavorite(movie.id)
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-black hover:bg-gray-800"
                }`}
                >
                {isFavorite(movie.id)
                    ? "Remove ❤️ from Favorites"
                    : "Add ❤️ to Favorites"}
            </button>

          <p className="text-gray-600 mb-4">{movie.overview}</p>

          <h3 className="font-bold mb-2">Cast:</h3>
          <ul className="grid grid-cols-2 gap-2">
            {cast.map(actor => (
              <li key={actor.id}>
                {actor.name} as {actor.character}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Trailer */}
      {trailer && (
        <div className="aspect-video">
          <h2 className="text-2xl font-bold mb-4">Trailer</h2>
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Movie Trailer"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
