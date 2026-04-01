import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";

const API = "http://localhost:8000";

export const Route = createFileRoute("/add")({
  component: AddMoviePage,
});

function AddMoviePage() {
  const [form, setForm] = useState({
    title: "",
    year: "",
    genre: "",
    director: "",
    actors: "",
    plot: "",
    personal_rating: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!form.title.trim()) {
      setError("Titel ist erforderlich!");
      return;
    }

    const body: Record<string, any> = { title: form.title };
    if (form.year) body.year = parseInt(form.year);
    if (form.genre) body.genre = form.genre;
    if (form.director) body.director = form.director;
    if (form.actors) body.actors = form.actors;
    if (form.plot) body.plot = form.plot;
    if (form.personal_rating) body.personal_rating = parseFloat(form.personal_rating);

    try {
      const res = await fetch(`${API}/movies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Fehler beim Hinzufügen");

      setSuccess(true);
      setForm({
        title: "",
        year: "",
        genre: "",
        director: "",
        actors: "",
        plot: "",
        personal_rating: "",
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(String(err));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Plus className="w-8 h-8 text-purple-400" />
        Film hinzufügen
      </h1>

      {success && (
        <div className="mb-6 p-4 bg-green-900/50 border border-green-700 rounded-xl text-green-300">
          ✅ Film erfolgreich hinzugefügt!
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-900/50 border border-red-700 rounded-xl text-red-300">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Titel *
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="z.B. Inception"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Jahr
            </label>
            <input
              type="number"
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="2010"
              min="1888"
              max="2100"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Genre
            </label>
            <input
              type="text"
              name="genre"
              value={form.genre}
              onChange={handleChange}
              placeholder="Sci-Fi, Action..."
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Regisseur
            </label>
            <input
              type="text"
              name="director"
              value={form.director}
              onChange={handleChange}
              placeholder="Christopher Nolan"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bewertung (0-10)
            </label>
            <input
              type="number"
              name="personal_rating"
              value={form.personal_rating}
              onChange={handleChange}
              placeholder="9.5"
              min="0"
              max="10"
              step="0.1"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Schauspieler
          </label>
          <input
            type="text"
            name="actors"
            value={form.actors}
            onChange={handleChange}
            placeholder="Leonardo DiCaprio, Tom Hardy..."
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Handlung
          </label>
          <textarea
            name="plot"
            value={form.plot}
            onChange={handleChange}
            placeholder="Kurze Beschreibung..."
            rows={3}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-lg transition"
        >
          🎬 Hinzufügen
        </button>
      </form>
    </div>
  );
}
