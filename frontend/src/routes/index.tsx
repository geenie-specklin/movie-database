import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, Eye, Trash2, Search } from "lucide-react";

interface Movie {
  id: number;
  title: string;
  year: number | null;
  genre: string | null;
  director: string | null;
  imdb_rating: number | null;
  personal_rating: number | null;
  watched: number;
}

const API = "http://localhost:8000";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMovies = async (query?: string) => {
    setLoading(true);
    const url = query ? `${API}/movies?q=${encodeURIComponent(query)}` : `${API}/movies`;
    const res = await fetch(url);
    setMovies(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMovies(search);
  };

  const toggleWatched = async (movie: Movie) => {
    await fetch(`${API}/movies/${movie.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ watched: movie.watched ? 0 : 1 }),
    });
    fetchMovies(search || undefined);
  };

  const deleteMovie = async (id: number) => {
    if (!confirm("Film wirklich löschen?")) return;
    await fetch(`${API}/movies/${id}`, { method: "DELETE" });
    fetchMovies(search || undefined);
  };

  return (
    <div>
      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Filme suchen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-medium transition"
        >
          Suchen
        </button>
      </form>

      {/* Movie Grid */}
      {loading ? (
        <div className="text-center text-gray-500 py-12">Laden...</div>
      ) : movies.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <p className="text-6xl mb-4">🎬</p>
          <p className="text-xl">Noch keine Filme</p>
          <p className="text-sm mt-2">
            Füge deinen ersten Film hinzu: <a href="/add" className="text-purple-400 hover:underline">Hinzufügen</a>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={`bg-gray-900 border rounded-xl p-5 hover:border-purple-500/50 transition ${
                movie.watched ? "border-green-700/50" : "border-gray-800"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-bold">{movie.title}</h3>
                  <p className="text-sm text-gray-400">
                    {movie.year || "—"} · {movie.genre || "—"}
                  </p>
                </div>
                <span className="text-2xl">{movie.watched ? "✅" : "📀"}</span>
              </div>

              {movie.director && (
                <p className="text-sm text-gray-400 mb-3">🎥 {movie.director}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  {movie.personal_rating && (
                    <span className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      {movie.personal_rating}
                    </span>
                  )}
                  {movie.imdb_rating && (
                    <span className="text-sm text-gray-500">IMDb: {movie.imdb_rating}</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleWatched(movie)}
                    className={`p-2 rounded-lg transition ${
                      movie.watched
                        ? "bg-green-900/50 text-green-400 hover:bg-green-900"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                    title={movie.watched ? "Als ungesehen markieren" : "Als gesehen markieren"}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteMovie(movie.id)}
                    className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:bg-red-900/50 hover:text-red-400 transition"
                    title="Löschen"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
