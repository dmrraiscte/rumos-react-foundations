import { FavoritesContext } from "../contexts/favorites-context";
import useMovies from "../hooks/useMovies";
import MovieList from "../components/MovieList";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { use } from "react";

export default function FavoritesPage() {
    const { movies, isLoading, error } = useMovies();
    const { favoriteIds } = use(FavoritesContext);
    const favoriteMovies = movies.filter((m) => favoriteIds.includes(m.id));
    useDocumentTitle(`Os Meus Favoritos (${favoriteIds.length}) · My Movies`);

    function renderFavoriteMovies() {
        return (
            <MovieList title="Os meus favoritos" movies={favoriteMovies}/>
        )
    }

    function renderErrorMessage() {
        return (
                <>
                    <h3 className="error">
                        Ocorreu um erro a carregar a lista de filmes
                    </h3>
                    <span className="error">{error}</span>
                </>
            );
    }


    function renderContent() {
        if (error) {
            return renderErrorMessage();
        }
        if (isLoading) {
            return <span>A carregar a lista de filmes...</span>
        } else {
            return renderFavoriteMovies();
        }
    }

    return (
        <>
            {renderContent()}
        </>
    );
}
