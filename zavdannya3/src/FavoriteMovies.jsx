import './FavoriteMovies.css';

const movies = [
  {
    id: 1,
    title: 'Інтерстеллар',
    poster: 'https://upload.wikimedia.org/wikipedia/uk/b/bc/Interstellar_film_poster.jpg',
  },
  {
    id: 2,
    title: 'Матриця',
    poster: 'https://upload.wikimedia.org/wikipedia/uk/c/c1/The_Matrix_Poster.jpg',
  },
];

function FavoriteMovies() {
  return (
    <div className="movies-card">
      <h3>Мої улюблені фільми</h3>
      <ol className="movies-list">
        {movies.map((movie) => (
          <li key={movie.id} className="movie-item">
            <span className="movie-title">{movie.title}</span>
            <img src={movie.poster} alt={movie.title} className="movie-poster" />
            <button className="btn-more">Детальніше</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default FavoriteMovies;
