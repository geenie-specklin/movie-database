import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const movies = sqliteTable("movies", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  year: integer("year"),
  genre: text("genre"),
  director: text("director"),
  actors: text("actors"),
  plot: text("plot"),
  posterUrl: text("poster_url"),
  imdbId: text("imdb_id").unique(),
  imdbRating: real("imdb_rating"),
  runtimeMin: integer("runtime_min"),
  country: text("country"),
  language: text("language"),
  personalRating: real("personal_rating"),
  personalNotes: text("personal_notes"),
  watched: integer("watched").default(0),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at").default("CURRENT_TIMESTAMP"),
});

const sqlite = new Database("movies.db");
sqlite.pragma("journal_mode = WAL");

export const db = drizzle(sqlite);

// Auto-create tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    year INTEGER,
    genre TEXT,
    director TEXT,
    actors TEXT,
    plot TEXT,
    poster_url TEXT,
    imdb_id TEXT UNIQUE,
    imdb_rating REAL,
    runtime_min INTEGER,
    country TEXT,
    language TEXT,
    personal_rating REAL,
    personal_notes TEXT,
    watched INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);
