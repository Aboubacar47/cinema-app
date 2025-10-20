const MovieCard = ({ movie }) => (
  <div className="movie-card">
    <img src={movie.poster} alt={movie.title} />
    <h3>{movie.title}</h3>
    <p>{movie.description}</p>
    <p>Note : {movie.rating}/5</p>
  </div>
);

export default MovieCard;