import { useState } from 'react'
import './App.css'

const movies = [
  {
    title: 'Harry Potter and the Sorcerer\'s Stone',
    year: 2001,
    genre: 'Fantasy',
    director: 'Chris Columbus',
    runtime: '2h 32m',
    rating: 7.6,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaBgAW4M4Gn3pT2wl5gnKIsq9Q58LnnauLzw7IK-PwJQ&s=10',
    plot:
      'A young wizard discovers who he is and begins his magical education at Hogwarts, where friendships, courage, and adventure await.',
    cast: 'Daniel Radcliffe, Emma Watson, Rupert Grint'
  },
  {
    title: 'Harry Potter and the Chamber of Secrets',
    year: 2002,
    genre: 'Fantasy',
    director: 'Chris Columbus',
    runtime: '2h 41m',
    rating: 7.4,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNzFl7SzvcnxWDxyExfND88qi8kV6wVZbTsptztvSwsg&s=10',
    plot:
      'As mysterious attacks begin at Hogwarts, Harry uncovers a hidden chamber and a dark secret tied to the school\'s past.',
    cast: 'Daniel Radcliffe, Emma Watson, Rupert Grint'
  },
  {
    title: 'Harry Potter and the Prisoner of Azkaban',
    year: 2004,
    genre: 'Fantasy',
    director: 'Alfonso Cuarón',
    runtime: '2h 22m',
    rating: 7.9,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXFFqs32zK33VPc9YSrbIpqB80_mBGw6jZgaPLPtfdVQ&s=10',
    plot:
      'When a dangerous prisoner escapes, Harry learns more about the truth behind his past and the looming threat of Voldemort.',
    cast: 'Daniel Radcliffe, Emma Watson, Rupert Grint'
  },
  {
    title: 'Harry Potter and the Goblet of Fire',
    year: 2005,
    genre: 'Adventure',
    director: 'Mike Newell',
    runtime: '2h 37m',
    rating: 7.7,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQachKBCHZ9bnaixQ2kGRCEqATFQMrKEXZGeQZwaqpbvw&s=10',
    plot:
      'Harry is unexpectedly chosen for the Triwizard Tournament, where danger grows darker and the wizarding world becomes more dangerous.',
    cast: 'Daniel Radcliffe, Emma Watson, Rupert Grint'
  }
]

const normalize = (value = '') => value.toLowerCase()

const App = () => {
  const [query, setQuery] = useState('Harry Potter and the Sorcerer\'s Stone')
  const [movie, setMovie] = useState(movies[0])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function searchMovie(e) {
    e.preventDefault()

    const trimmedQuery = query.trim()
    if (!trimmedQuery) {
      setMovie(null)
      setError('Enter a movie title.')
      return
    }

    const queryTerms = normalize(trimmedQuery)
      .split(/\s+/)
      .filter(Boolean)

    setLoading(true)
    setError('')
    setMovie(null)

    const matches = movies.filter(({ title, genre, director, cast }) =>
      [title, genre, director, cast].some((value) => {
        const normalizedValue = normalize(value)
        return queryTerms.every((term) => normalizedValue.includes(term))
      })
    )

    window.setTimeout(() => {
      if (matches.length === 0) {
        setError(`No movies found for "${trimmedQuery}".`)
      } else {
        setMovie(matches[0])
      }
      setLoading(false)
    }, 350)
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <span className="eyebrow">MAGICAL ARCHIVE</span>
        <h1>Search the wizarding world.</h1>
        <p>Explore the magical adventures of Harry Potter and the Hogwarts years.</p>
      </header>

      <form className="search-form" onSubmit={searchMovie}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Movie title"
          placeholder="Search Harry Potter..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p className="notice error-notice" role="alert">{error}</p>}
      {loading && <p className="notice" role="status">Searching the castle...</p>}

      {movie && (
        <section className="movie-card" aria-label={`${movie.title} details`}>
          <div className="movie-poster">
            <img src={movie.poster} alt={movie.title} />
          </div>

          <div className="movie-details">
            <div className="movie-heading">
              <div>
                <span className="chip">{movie.genre}</span>
                <h2>{movie.title}</h2>
              </div>
              <span className="rating">★ {movie.rating.toFixed(1)}</span>
            </div>

            <p className="meta">{movie.year} • {movie.runtime} • {movie.director}</p>
            <p className="plot">{movie.plot}</p>

            <div className="movie-stats">
              <div className="stat">
                <span className="stat-value">{movie.year}</span>
                <span className="stat-label">Released</span>
              </div>
              <div className="stat">
                <span className="stat-value">{movie.runtime}</span>
                <span className="stat-label">Runtime</span>
              </div>
              <div className="stat">
                <span className="stat-value">{movie.genre}</span>
                <span className="stat-label">Genre</span>
              </div>
            </div>

            <p className="cast">
              <strong>Cast:</strong> {movie.cast}
            </p>
          </div>
        </section>
      )}

      {!movie && !error && !loading && (
        <div className="empty-state" aria-hidden="true">
          <span className="empty-icon" />
          <span>Magic will appear here</span>
        </div>
      )}
    </main>
  )
}

export default App
