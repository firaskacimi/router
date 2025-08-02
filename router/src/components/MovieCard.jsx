import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="block max-w-xs">
      <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
        <img src={movie.posterURL} alt={movie.title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h2 className="text-xl font-semibold">{movie.title}</h2>
          <p className="text-sm text-gray-600">Rating: {movie.rating}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
