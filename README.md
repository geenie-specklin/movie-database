# 🎬 Filmdatenbank

Dein persönlicher Filmmanager — CLI & API.

## Features

- 📀 Filme hinzufügen, suchen, bewerten
- 👁 Gesehen-Status tracken
- ⭐ Eigene Bewertungen (0-10)
- 🔍 Suche nach Titel, Regisseur, Genre
- 🌐 REST API (FastAPI)
- 💻 Kommandozeilen-Interface (Typer + Rich)
- 💾 SQLite — schnell & portabel

## Installation

```bash
pip install -e .
```

## CLI Nutzung

```bash
# Film hinzufügen
mdb add "Inception" --year 2010 --genre "Sci-Fi" --director "Christopher Nolan"

# Filme durchsuchen
mdb search "Nolan"

# Alle Filme listen
mdb list

# Als gesehen markieren
mdb watch 1 --rating 9.5 --notes "Meisterwerk!"

# Statistiken
mdb stats

# Film löschen
mdb remove 1
```

## API starten

```bash
uvicorn movie_db.api.app:app --reload --port 8000
```

Dann unter http://localhost:8000/docs die interaktive API-Dokumentation.

## Endpunkte

| Methode | Pfad | Beschreibung |
|---------|------|-------------|
| GET | `/` | Health Check |
| POST | `/movies` | Film erstellen |
| GET | `/movies` | Filme listen/suchen |
| GET | `/movies/{id}` | Film anzeigen |
| PATCH | `/movies/{id}` | Film bearbeiten |
| DELETE | `/movies/{id}` | Film löschen |
| GET | `/stats` | Statistiken |

## Tech Stack

- **Python 3.11+**
- **FastAPI** — REST API
- **SQLAlchemy** — ORM
- **SQLite** — Datenbank
- **Typer** — CLI
- **Rich** — Schöne Konsolenausgabe
- **Pydantic** — Validierung

## Lizenz

MIT
