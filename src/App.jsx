import { useEffect, useState } from "react";

const API_BASE = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [query, setQuery] = useState("");
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const savedQuery = localStorage.getItem("movie-search-query");
    if (savedQuery) setQuery(savedQuery);
  }, []);

  async function searchMovie(event) {
    event?.preventDefault();

    const title = query.trim();
    setSearched(true);
    setMessage("");
    setMovie(null);

    if (!title) {
      setMessage("Please enter a movie title.");
      return;
    }

    if (!API_KEY) {
      setMessage("Add your OMDb API key to the .env file, then restart the development server.");
      return;
    }

    setLoading(true);
    localStorage.setItem("movie-search-query", title);

    try {
      const searchResponse = await fetch(
        `${API_BASE}?apikey=${encodeURIComponent(API_KEY)}&s=${encodeURIComponent(title)}&type=movie`
      );
      const searchData = await searchResponse.json();

      if (searchData.Response === "False" || !searchData.Search?.length) {
        setMessage("Movie not found");
        return;
      }

      // Use the first title match, then fetch its full details so the plot is available.
      const firstMatch = searchData.Search[0];

      const detailResponse = await fetch(
        `${API_BASE}?apikey=${encodeURIComponent(API_KEY)}&i=${encodeURIComponent(firstMatch.imdbID)}&plot=full`
      );
      const detailData = await detailResponse.json();

      if (detailData.Response === "False") {
        setMessage("Movie not found");
        return;
      }

      setMovie(detailData);
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setQuery("");
    setMovie(null);
    setMessage("");
    setSearched(false);
    localStorage.removeItem("movie-search-query");
  }

  const hasPoster = movie?.Poster && movie.Poster !== "N/A";

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">M</div>
          <div>
            <span className="brand-title">Movie<span>Find</span></span>
            <small>React Movie Search</small>
          </div>
        </div>
        <div className="tech-badge">
          <span className="status-dot" />
          OMDb API
        </div>
      </header>

      <section className="hero">
        <p className="eyebrow">DISCOVER YOUR NEXT WATCH</p>
        <h1>Find a movie.<br /><span>Get the details.</span></h1>
        <p className="hero-copy">
          Search by title and instantly see the poster, release year, rating and plot summary.
        </p>

        <form className="search-box" onSubmit={searchMovie}>
          <div className="search-icon" aria-hidden="true">⌕</div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movie title..."
            aria-label="Movie title"
          />
          {query && (
            <button type="button" className="clear-button" onClick={() => setQuery("")} aria-label="Clear search">
              ×
            </button>
          )}
          <button className="search-button" type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <div className="hint">
          <span>⌘</span> Try <button onClick={() => { setQuery("Inception"); }} type="button">Inception</button>
          <button onClick={() => { setQuery("Interstellar"); }} type="button">Interstellar</button>
          <button onClick={() => { setQuery("The Dark Knight"); }} type="button">The Dark Knight</button>
        </div>
      </section>

      <section className="result-area" aria-live="polite">
        {loading && (
          <div className="state-card">
            <div className="spinner" />
            <h2>Finding your movie...</h2>
            <p>Fetching the latest details from OMDb.</p>
          </div>
        )}

        {!loading && message && (
          <div className="state-card error-card">
            <div className="state-icon">!</div>
            <h2>{message}</h2>
            <p>Try another title or check the spelling and try again.</p>
            <button className="secondary-button" onClick={handleReset}>Start over</button>
          </div>
        )}

        {!loading && !message && movie && (
          <article className="movie-card">
            <div className="poster-wrap">
              {hasPoster ? (
                <img src={movie.Poster} alt={`${movie.Title} poster`} className="poster" />
              ) : (
                <div className="poster-placeholder">
                  <span>🎬</span>
                  <small>No poster available</small>
                </div>
              )}
              <div className="poster-shine" />
            </div>

            <div className="movie-content">
              <div className="movie-topline">
                <span className="pill">{movie.Type || "Movie"}</span>
                {movie.Rated && movie.Rated !== "N/A" && <span className="muted-pill">{movie.Rated}</span>}
              </div>

              <h2>{movie.Title}</h2>
              <p className="subtitle">
                {movie.Year} {movie.Runtime !== "N/A" ? `• ${movie.Runtime}` : ""}
                {movie.Genre !== "N/A" ? ` • ${movie.Genre}` : ""}
              </p>

              <div className="stats">
                <div className="stat">
                  <span className="stat-icon">★</span>
                  <div>
                    <strong>{movie.imdbRating !== "N/A" ? movie.imdbRating : "—"}</strong>
                    <small>IMDb Rating</small>
                  </div>
                </div>
                <div className="stat">
                  <span className="stat-icon">◷</span>
                  <div>
                    <strong>{movie.Year}</strong>
                    <small>Release Year</small>
                  </div>
                </div>
              </div>

              <div className="plot">
                <h3>Plot Summary</h3>
                <p>{movie.Plot && movie.Plot !== "N/A" ? movie.Plot : "No plot summary is available for this movie."}</p>
              </div>

              {movie.Director && movie.Director !== "N/A" && (
                <p className="director"><span>Directed by</span> {movie.Director}</p>
              )}

              <button className="secondary-button" onClick={handleReset}>Search another movie</button>
            </div>
          </article>
        )}

        {!loading && !message && !movie && (
          <div className="empty-state">
            <div className="film-icon">▣</div>
            <h2>{searched ? "Search for a movie" : "Your movie will appear here"}</h2>
            <p>Enter a title above to view its details.</p>
          </div>
        )}
      </section>

      <footer>
        <span>Built with React • useState • useEffect • fetch</span>
        <span>Movie data by OMDb API</span>
      </footer>
    </main>
  );
}

export default App;