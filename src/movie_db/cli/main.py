"""CLI interface for the movie database."""

import typer
from rich.console import Console
from rich.table import Table

from movie_db.models import init_db
from movie_db.services import MovieService

app = typer.Typer(
    name="mdb",
    help="🎬 Filmdatenbank — Dein persönlicher Filmmanager",
    no_args_is_help=True,
)
console = Console()
service = MovieService()


@app.callback()
def main():
    """🎬 Filmdatenbank — Dein persönlicher Filmmanager."""
    init_db()


@app.command()
def add(
    title: str = typer.Argument(..., help="Filmtitel"),
    year: int = typer.Option(None, "--year", "-y", help="Erscheinungsjahr"),
    genre: str = typer.Option(None, "--genre", "-g", help="Genre"),
    director: str = typer.Option(None, "--director", "-d", help="Regisseur"),
    rating: float = typer.Option(None, "--rating", "-r", help="Eigene Bewertung (0-10)"),
):
    """Einen Film hinzufügen."""
    movie = service.add_movie(title=title, year=year, genre=genre, director=director, personal_rating=rating)
    console.print(f"✅ Hinzugefügt: [bold green]{movie.display_title}[/bold green]")


@app.command()
def search(query: str = typer.Argument(..., help="Suchbegriff")):
    """Filme durchsuchen."""
    results = service.search(query)
    if not results:
        console.print(f"🔍 Keine Ergebnisse für '{query}'")
        return

    table = Table(title=f"🔍 Ergebnisse für '{query}'")
    table.add_column("ID", style="dim")
    table.add_column("Titel", style="bold")
    table.add_column("Jahr")
    table.add_column("Genre")
    table.add_column("Bewertung")

    for m in results:
        rating = f"⭐ {m.personal_rating}" if m.personal_rating else "—"
        watched = "👁" if m.watched else ""
        table.add_row(str(m.id), f"{watched} {m.title}", str(m.year or "—"), m.genre or "—", rating)

    console.print(table)


@app.command()
def list(limit: int = typer.Option(50, "--limit", "-n", help="Anzahl")):
    """Alle Filme auflisten."""
    movies = service.get_all(limit=limit)
    if not movies:
        console.print("📀 Keine Filme in der Datenbank. Füge welche hinzu mit: mdb add")
        return

    table = Table(title=f"📀 Filme ({len(movies)})")
    table.add_column("ID", style="dim")
    table.add_column("Titel", style="bold")
    table.add_column("Jahr")
    table.add_column("Genre")
    table.add_column("Bewertung")
    table.add_column("Gesehen")

    for m in movies:
        rating = f"⭐ {m.personal_rating}" if m.personal_rating else "—"
        watched = "✅" if m.watched else "—"
        table.add_row(str(m.id), m.title, str(m.year or "—"), m.genre or "—", rating, watched)

    console.print(table)


@app.command()
def watch(
    movie_id: int = typer.Argument(..., help="Film-ID"),
    rating: float = typer.Option(None, "--rating", "-r", help="Bewertung (0-10)"),
    notes: str = typer.Option(None, "--notes", "-n", help="Notizen"),
):
    """Film als gesehen markieren."""
    movie = service.mark_watched(movie_id, rating=rating, notes=notes)
    if not movie:
        console.print(f"❌ Film mit ID {movie_id} nicht gefunden")
        return
    console.print(f"👁 Gesehen: [bold]{movie.display_title}[/bold]")


@app.command()
def remove(movie_id: int = typer.Argument(..., help="Film-ID")):
    """Film löschen."""
    if service.delete_movie(movie_id):
        console.print(f"🗑️ Film {movie_id} gelöscht")
    else:
        console.print(f"❌ Film mit ID {movie_id} nicht gefunden")


@app.command()
def stats():
    """Statistiken anzeigen."""
    s = service.get_stats()
    console.print(f"📀 Gesamt: [bold]{s['total']}[/bold] | 👁 Gesehen: [bold]{s['watched']}[/bold] | 📋 Offen: [bold]{s['unwatched']}[/bold]")


if __name__ == "__main__":
    app()
