import MovieCard from "./MovieCard";

export default function MovieList({ title, movies, sortByRating }) {

  const internalMovies = sortByRating === true ? (movies.toSorted((a,b) => b.rating - a.rating)) : (movies);
    
  function renderMovies(movies) {
    return movies.map((m) => <MovieCard key={m.id} movie={m} />);
  }

  return (
    <section>
      <h2 className="section-title">
        {title} <small>({internalMovies.length})</small>
      </h2>
      {internalMovies.length === 0 ? (
        <p className="empty">Nenhum Filme</p>
      ) : (
        <section className="grid">
          {renderMovies(internalMovies)}
        </section>
      )}
    </section>
  );
}
