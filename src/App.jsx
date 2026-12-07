import { useState, useEffect } from "react";
import MovieList from "./components/MovieList.jsx";
import MovieForm from "./components/MovieForm.jsx";
import Filter from "./components/Filter.jsx";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import { Routes, Route } from "react-router";
import MovieDetails from "./components/MovieDetails.jsx";
function App() {
  const [editingMovie, setEditingMovie] = useState(null);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Interstellar",
      description:
        "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
      posterURL:
        "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      rating: 8.7,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E?si=MDKWQlzW5G4MD8uW",
    },
    {
      id: 2,
      title: "Inception",
      description:
        "A skilled thief enters people's dreams to steal secrets and attempts the impossible: planting an idea.",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiZ8FMwDfgX39E3c8Kn8H_z6e3LA9ygaPYorTy6ofE-Ko03dIUCn4ETnX4&s=10",
      rating: 8.8,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0?si=jSrr7ByOG4P-AK4G",
    },
    {
      id: 3,
      title: "The Dark Knight",
      description:
        "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into chaos.",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnI3jpgJEOgv4FSIlw1rW3_XdorLENcrWlHMI4Rx_MsA&s=10",
      rating: 9.0,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY?si=PW6zEtBefIkFzo2X",
    },
    {
      id: 4,
      title: "The Matrix",
      description:
        "A computer hacker discovers that reality is a simulation controlled by intelligent machines.",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEbMWiF0tNgDKHYSCEzkKjmfz0nXiRUWcoPyBpQzXWJAWAKEXj_n86CmvB&s=10",
      rating: 8.7,
      trailer: "https://www.youtube.com/embed/vKQi3bBA1y8?si=zh2udSAAt7T6gVwm",
    },
    {
      id: 5,
      title: "Pulp Fiction",
      description:
        "The lives of two hitmen, a boxer and several criminals intertwine in a series of unexpected events.",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      rating: 8.8,
      trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY?si=sEjeSMDvntJXPvj8",
    },
    {
      id: 6,
      title: "The Shawshank Redemption",
      description:
        "Two imprisoned men form an extraordinary friendship while holding on to hope behind prison walls.",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
      rating: 9.3,
      trailer: "https://www.youtube.com/embed/NmzuHjWmXOc?si=CdvyHxUoTgwvcIVv",
    },
  ]);
  //local storage
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const savedMovies = localStorage.getItem("movies");
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    }
    setIsLoaded(true);
  }, []);
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("movies", JSON.stringify(movies));
    }
  }, [movies, isLoaded]);
  //end local storage
  //adding movie
  function handleAddMovie(newMovie) {
    setMovies([...movies, newMovie]);
  }
  //deleting movie
  function handleDeleteMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }
  //editing movie
  function handleEditMovie(movie) {
    setEditingMovie(movie);
  }
  function handleUpdateMovie(updatedMovie) {
    setMovies(
      movies.map((movie) =>
        movie.id === updatedMovie.id ? updatedMovie : movie,
      ),
    );
  }
  function handleCancelEdit() {
    setEditingMovie(null);
  }
  //filtering
  var filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter,
  );
  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <div id="collection" className="container cine-collection">
                <div className="collection-header">
                  <h2>YOUR COLLECTION</h2>
                  <p>Discover your next cinematic experience.</p>
                </div>
                <Filter
                  titleFilter={titleFilter}
                  setTitleFilter={setTitleFilter}
                  ratingFilter={ratingFilter}
                  setRatingFilter={setRatingFilter}
                />
                <MovieForm
                  onAddMovie={handleAddMovie}
                  editingMovie={editingMovie}
                  onUpdateMovie={handleUpdateMovie}
                  onCancelEdit={handleCancelEdit}
                />
                <MovieList
                  movies={filteredMovies}
                  onDeleteMovie={handleDeleteMovie}
                  onEditMovie={handleEditMovie}
                />
              </div>
            </>
          }
        />
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </>
  );
}

export default App;
