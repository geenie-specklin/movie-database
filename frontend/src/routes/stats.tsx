import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";

const API = "http://localhost:8000";

interface Stats {
  total: number;
  watched: number;
  unwatched: number;
}

export const Route = createFileRoute("/stats")({
  component: StatsPage,
});

function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch(`${API}/stats`)
      .then((r) => r.json())
      .then(setStats);
  }, []);

  if (!stats) return <div className="text-gray-500">Laden...</div>;

  const watchedPercent = stats.total > 0 ? Math.round((stats.watched / stats.total) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <BarChart3 className="w-8 h-8 text-purple-400" />
        Statistiken
      </h1>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-purple-400">{stats.total}</p>
          <p className="text-gray-400 mt-2">📀 Filme</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-green-400">{stats.watched}</p>
          <p className="text-gray-400 mt-2">👁 Gesehen</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-yellow-400">{stats.unwatched}</p>
          <p className="text-gray-400 mt-2">📋 Offen</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex justify-between mb-3">
          <span className="text-gray-300">Fortschritt</span>
          <span className="text-purple-400 font-bold">{watchedPercent}%</span>
        </div>
        <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${watchedPercent}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-3">
          {stats.watched} von {stats.total} Filmen gesehen
        </p>
      </div>
    </div>
  );
}
