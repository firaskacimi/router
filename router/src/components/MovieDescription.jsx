import { useParams, useNavigate } from "react-router-dom";
import movies from "../movies";


const MovieDescription = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <div className="p-6">Movie not found</div>;

  return (
    <div className="p-6">
      <button
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => navigate("/")}
      >
        ⬅ Back to Home
      </button>

      <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
      <p className="mb-4">{movie.description}</p>

      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src={movie.trailer}
          title="Trailer"
          frameBorder="0"
          allowFullScreen
          className="w-full h-96 rounded"
        />
      </div>
    </div>
  );
};

export default MovieDescription;
