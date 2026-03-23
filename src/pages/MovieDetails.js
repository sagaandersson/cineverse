import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetails, fetchMovieVideos } from "../services/tmdb";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      const movieData = await fetchMovieDetails(id);
      setMovie(movieData);

      const videoData = await fetchMovieVideos(id);
      const trailerVideo = videoData.results.find(
        (vid) => vid.type === "Trailer",
      );
      if (trailerVideo) {
        setTrailer(trailerVideo.key);
      }
    };

    loadMovie();
  }, [id]);

  if (!movie) return <div className="container">Loading...</div>;

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="movie-details">
      <div
        className="backdrop"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      ></div>

      <div className="details-content container">
        <img className="details-poster" src={posterUrl} alt={movie.title} />

        <div className="details-info">
          <h1>{movie.title}</h1>
          <p>⭐ {movie.vote_average}</p>
          <p>{movie.overview}</p>

          {trailer && (
            <div className="trailer">
              <iframe
                width="100%"
                height="400"
                src={`https://www.youtube.com/embed/${trailer}`}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
