import { useState, useEffect } from "react";

function MovieForm({ onAddMovie, editingMovie, onUpdateMovie, onCancelEdit }) {
  const [addTitle, setAddTitle] = useState("");
  const [addDescription, setAddDescription] = useState("");
  const [addPosterUrl, setAddPosterUrl] = useState("");
  const [addRating, setAddRating] = useState("");
  useEffect(() => {
    if (editingMovie) {
      setAddTitle(editingMovie.title ?? "");
      setAddDescription(editingMovie.description ?? "");
      setAddPosterUrl(editingMovie.posterURL ?? "");
      setAddRating(editingMovie.rating ?? "");
    }
  }, [editingMovie]);
  function handleSubmit(e) {
    e.preventDefault();
    const newMovie = {
      id: editingMovie ? editingMovie.id : Date.now(),
      title: addTitle,
      description: addDescription,
      posterURL: addPosterUrl,
      rating: Number(addRating),
    };
    if (editingMovie) {
      onUpdateMovie(newMovie);
      onCancelEdit();
    } else {
      onAddMovie(newMovie);
    }
    setAddTitle("");
    setAddDescription("");
    setAddPosterUrl("");
    setAddRating("");
  }
  return (
    <>
      <form onSubmit={handleSubmit} className="cine-form">
        <input
          type="text"
          value={addTitle}
          placeholder="add title"
          onChange={(e) => setAddTitle(e.target.value)}
        />
        <input
          type="text"
          value={addDescription}
          placeholder="add description"
          onChange={(e) => setAddDescription(e.target.value)}
        />
        <input
          type="text"
          value={addPosterUrl}
          placeholder="add poster link"
          onChange={(e) => setAddPosterUrl(e.target.value)}
        />
        <input
          type="number"
          value={addRating}
          placeholder="add rating"
          onChange={(e) => setAddRating(e.target.value)}
        />
        <button type="submit" className="btn btn-danger">
          Submit
        </button>
      </form>
    </>
  );
}

export default MovieForm;
