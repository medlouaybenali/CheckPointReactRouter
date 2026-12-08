function MovieCard({
  id,
  title,
  description,
  posterURL,
  rating,
  onDelete,
  onEdit,
}) {
  return (
    <>
      <img src={posterURL} alt={title} className="card-img-top" />
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p className="card-text">{description}</p>
        <p className="card-text">⭐{rating}/10</p>
      </div>
      <div className="buttons">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          className="btn btn-danger"
        >
          Delete
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit({
              id,
              title,
              description,
              posterURL,
              rating,
            });
          }}
          className="btn btn-danger"
        >
          Edit
        </button>
      </div>
    </>
  );
}

export default MovieCard;
