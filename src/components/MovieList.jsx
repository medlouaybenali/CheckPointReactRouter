import MovieCard from "./MovieCard.jsx";
import { useNavigate } from "react-router";
function MovieList({ movies, onDeleteMovie, onEditMovie }) {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-4 h-100" key={movie.id}>
            <div
              className="card cine-movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <MovieCard
                id={movie.id}
                title={movie.title}
                description={movie.description}
                posterURL={movie.posterURL}
                rating={movie.rating}
                onDelete={onDeleteMovie}
                onEdit={onEditMovie}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
