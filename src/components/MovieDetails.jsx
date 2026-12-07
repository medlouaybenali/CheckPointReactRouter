import { useParams, useNavigate } from "react-router";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === +id);
  if (!movie) {
    return <p>Movie not found</p>;
  }
  return (
    <div className="movie-details-container">
      <div className="movie-details-page">
        <h1 className="movie-details-title">{movie.title}</h1>
        <p className="movie-details-description">{movie.description}</p>
        <p className="movie-details-rating">⭐ {movie.rating} / 10</p>
        <div className="movie-trailer">
          <iframe
            width="560"
            height="315"
            src={movie.trailer}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
        <button className="movie-home-btn" onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
