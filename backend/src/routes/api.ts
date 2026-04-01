import { Hono } from "hono";
import { cors } from "hono/cors";
import { db, movies } from "../db/schema.js";
import { eq, or, like, sql } from "drizzle-orm";

const api = new Hono();

api.use("/*", cors({ origin: "*" }));

// List / Search
api.get("/movies", (c) => {
  const q = c.req.query("q");
  const limit = parseInt(c.req.query("limit") || "50");
  const offset = parseInt(c.req.query("offset") || "0");

  if (q) {
    const search = `%${q}%`;
    const results = db
      .select()
      .from(movies)
      .where(
        or(
          like(movies.title, search),
          like(movies.director, search),
          like(movies.actors, search),
          like(movies.genre, search)
        )
      )
      .orderBy(movies.title)
      .limit(limit)
      .offset(offset)
      .all();
    return c.json(results);
  }

  const results = db
    .select()
    .from(movies)
    .orderBy(movies.title)
    .limit(limit)
    .offset(offset)
    .all();
  return c.json(results);
});

// Get by ID
api.get("/movies/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const movie = db.select().from(movies).where(eq(movies.id, id)).get();
  if (!movie) return c.json({ error: "Not found" }, 404);
  return c.json(movie);
});

// Create
api.post("/movies", async (c) => {
  const body = await c.req.json();
  if (!body.title?.trim()) return c.json({ error: "Title required" }, 400);

  const result = db
    .insert(movies)
    .values({
      title: body.title,
      year: body.year ?? null,
      genre: body.genre ?? null,
      director: body.director ?? null,
      actors: body.actors ?? null,
      plot: body.plot ?? null,
      posterUrl: body.posterUrl ?? null,
      imdbId: body.imdbId ?? null,
      imdbRating: body.imdbRating ?? null,
      runtimeMin: body.runtimeMin ?? null,
      country: body.country ?? null,
      language: body.language ?? null,
      personalRating: body.personalRating ?? null,
      personalNotes: body.personalNotes ?? null,
      watched: body.watched ?? 0,
    })
    .run();

  const movie = db
    .select()
    .from(movies)
    .where(eq(movies.id, Number(result.lastInsertRowid)))
    .get();
  return c.json(movie, 201);
});

// Update
api.patch("/movies/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json();

  const existing = db.select().from(movies).where(eq(movies.id, id)).get();
  if (!existing) return c.json({ error: "Not found" }, 404);

  const camelToSnake: Record<string, string> = {
    posterUrl: "poster_url",
    imdbId: "imdb_id",
    imdbRating: "imdb_rating",
    runtimeMin: "runtime_min",
    personalRating: "personal_rating",
    personalNotes: "personal_notes",
    createdAt: "created_at",
    updatedAt: "updated_at",
  };

  const updates: Record<string, any> = {};
  for (const [key, value] of Object.entries(body)) {
    if (value !== undefined && key !== "id") {
      updates[camelToSnake[key] ?? key] = value;
    }
  }

  if (Object.keys(updates).length > 0) {
    updates.updated_at = new Date().toISOString();
    db.update(movies).set(updates).where(eq(movies.id, id)).run();
  }

  const movie = db.select().from(movies).where(eq(movies.id, id)).get();
  return c.json(movie);
});

// Delete
api.delete("/movies/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const existing = db.select().from(movies).where(eq(movies.id, id)).get();
  if (!existing) return c.json({ error: "Not found" }, 404);

  db.delete(movies).where(eq(movies.id, id)).run();
  return c.body(null, 204);
});

// Stats
api.get("/stats", (c) => {
  const total = db.select({ count: sql<number>`count(*)` }).from(movies).get();
  const watched = db
    .select({ count: sql<number>`count(*)` })
    .from(movies)
    .where(eq(movies.watched, 1))
    .get();

  return c.json({
    total: total?.count ?? 0,
    watched: watched?.count ?? 0,
    unwatched: (total?.count ?? 0) - (watched?.count ?? 0),
  });
});

export default api;
