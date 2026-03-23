import React, { useEffect, useState } from "react";
import { fetchTrending } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        const data = await fetchTrending();
        setMovies(data.results);
      } catch (err) {
        setError("Något gick fel vid hämtning av filmer.");
      } finally {
        setLoading(false);
      }
    };

    getTrendingMovies();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <h2 style={{ color: "white", textAlign: "center" }}>{error}</h2>;
  }

  return (
    <div className="home">
      <h1 className="page-title">Trending Movies This Week</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
