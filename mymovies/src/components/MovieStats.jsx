
export default function MovieStats({movies}) {

    function renderMovies(movies) {
        return (
            <div className="stat">
                <span>
                    Quantidade de filmes na lista: <strong>{movies.length}</strong>
                </span>
            </div>
        )
    }

    function renderRatingAverage(movies) {
        const average = movies.filter(m => m.rating != null)
            .reduce((sum, movie) => sum + movie.rating, 0) / movies.length;
        return (
            <div className="stat">
                <span>
                    Média das classificações: <strong>{average.toFixed(1)}</strong>
                </span>
            </div>
        )
    }

    function renderBest(movies) {
        const {title} = movies.toSorted((a,b) => b.rating - a.rating)[0];
        return (
            <div className="stat">
                <span>
                    Titulo do melhor filme: <strong>{title}</strong>
                </span>
            </div>
        )
    }

    function renderNoRating(movies) {
        const number = movies.filter(m => m.rating == null).length;
        return (
            <div className="stat">
                <span>
                    Quantidade de filmes sem rating: <strong>{number}</strong>
                </span>
            </div>
        )
    }

  return (
    <section className="stats">
        {movies.length === 0 ? (
            <p className="empty">Sem dados</p>
        ) : (
            <>
                {renderMovies(movies)}
                {renderRatingAverage(movies)}
                {renderBest(movies)}
                {renderNoRating(movies)}
            </>
        )}
    </section>
  )
}
