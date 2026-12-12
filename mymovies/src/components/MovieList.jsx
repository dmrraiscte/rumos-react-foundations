import MovieCard from "./MovieCard";

export default function MovieList({ title, movies, favoriteIds, onToggleFavorite }) {
    
  function renderMovies(movies) {
    return movies.map((m) => (
      <MovieCard 
        key={m.id} 
        movie={m} 
        isFavorite={favoriteIds.includes(m.id)}
        onToggleFavorite={onToggleFavorite}
      />
    ));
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
