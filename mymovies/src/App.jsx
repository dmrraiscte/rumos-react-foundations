
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';

import db from '../db.json';
import MovieList from './components/MovieList';
import MovieStats from './components/MovieStats';

function App() {

  const movies = db.movies
  const bestMovies = db.movies.filter( m => m.rating >= 9);
  const thisCentury = db.movies.filter( m => m.year >= 2000);
  const fromTheFuture = db.movies.filter( m => m.year >= 2026);

  let moviesByDirector = Object.groupBy(movies, (m) => m.director);
  moviesByDirector = Object.entries(moviesByDirector)
    .map(arr => ({director: arr[0],films: arr[1]}))
    .filter(({director, films}) => films.length >= 3);

  function renderDirectorMovies(directorMovies) {
    return directorMovies.map(({director,films}) =>
      <MovieList
        key={director} 
        title={director} 
        movies={films} 
        sortByRating
      />
    )
  }

  return (
    <>
      <main className="app">
        <Header />
        <MovieStats movies={movies} />
        <MovieList title='Os Melhores' movies={bestMovies} />
        <MovieList title='Deste Século' movies={thisCentury} />
        <MovieList title='Do Futuro' movies={fromTheFuture} />
        <MovieList title='Todos Os Filmes' movies={movies} sortByRating />
        {renderDirectorMovies(moviesByDirector)}
      </main>
      <Footer />
    </>
  )
}

export default App
