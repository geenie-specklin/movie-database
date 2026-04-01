import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
  component: RootLayout,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "🎬 Filmdatenbank" },
    ],
    links: [{ rel: "stylesheet", href: "/src/styles/app.css" }],
  }),
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold flex items-center gap-2">
            🎬 <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Filmdatenbank</span>
          </a>
          <nav className="flex gap-6">
            <a href="/" className="text-gray-300 hover:text-white transition">Filme</a>
            <a href="/add" className="text-gray-300 hover:text-white transition">Hinzufügen</a>
            <a href="/stats" className="text-gray-300 hover:text-white transition">Statistiken</a>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
