import { useNavigate, useParams } from "react-router";
import useMovies from "../hooks/useMovies";
import { use } from "react";
import { FavoritesContext } from "../contexts/favorites-context";
import RatingForm from "../components/RatingForm";

export default function MovieDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { movies, isLoading } = useMovies();
    const { favoriteIds, toggleFavorite } = use(FavoritesContext);

    if (isLoading) {
        return <p className="status">A carregar o Filme ....</p>;
    }

    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return <p className="status error">Não Ha filme com o id : {id}</p>;
    }

    const isFavorite = favoriteIds.includes(movie.id);

    async function deleteMovie() {
        await fetch(`http://localhost:3000/movies/${movie.id}`, {
            method: "DELETE",
        });
        
        if(favoriteIds.includes(id)) {
          toggleFavorite(id);
        }
        navigate("/"); // de volta à lista
    }

    return (
        <article className="movie-details">
            <title>{`${movie.title} · My Movies`}</title>
            <button className="back" onClick={() => navigate(-1)}>
                ← Voltar
            </button>
            <h2>{movie.title}</h2>
            <p className="subtitle">
                {movie.director} · {movie.year}
            </p>
            <button
                className="favorite"
                onClick={() => toggleFavorite(movie.id)}
            >
                {isFavorite ? "💚" : "🤍"}
            </button>
            <RatingForm movie={movie}></RatingForm>
            <form action={deleteMovie} className="delete-form">
              <button className="submit delete">🗑️ Apagar o filme</button>
            </form>
        </article>
    );
}
