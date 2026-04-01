"""Business logic for movie operations."""

from typing import Optional

from sqlalchemy import or_

from movie_db.models import Movie, get_session


class MovieService:
    """Service for managing movies."""

    def add_movie(
        self,
        title: str,
        year: Optional[int] = None,
        genre: Optional[str] = None,
        director: Optional[str] = None,
        actors: Optional[str] = None,
        plot: Optional[str] = None,
        imdb_id: Optional[str] = None,
        imdb_rating: Optional[float] = None,
        runtime_min: Optional[int] = None,
        poster_url: Optional[str] = None,
        country: Optional[str] = None,
        language: Optional[str] = None,
        personal_rating: Optional[float] = None,
        personal_notes: Optional[str] = None,
    ) -> Movie:
        """Add a new movie to the database."""
        session = get_session()
        try:
            movie = Movie(
                title=title,
                year=year,
                genre=genre,
                director=director,
                actors=actors,
                plot=plot,
                imdb_id=imdb_id,
                imdb_rating=imdb_rating,
                runtime_min=runtime_min,
                poster_url=poster_url,
                country=country,
                language=language,
                personal_rating=personal_rating,
                personal_notes=personal_notes,
            )
            session.add(movie)
            session.commit()
            session.refresh(movie)
            return movie
        finally:
            session.close()

    def search(self, query: str, limit: int = 20) -> list[Movie]:
        """Search movies by title, director, or actors."""
        session = get_session()
        try:
            search = f"%{query}%"
            return (
                session.query(Movie)
                .filter(
                    or_(
                        Movie.title.ilike(search),
                        Movie.director.ilike(search),
                        Movie.actors.ilike(search),
                        Movie.genre.ilike(search),
                    )
                )
                .order_by(Movie.title)
                .limit(limit)
                .all()
            )
        finally:
            session.close()

    def get_all(self, limit: int = 50, offset: int = 0) -> list[Movie]:
        """Get all movies with pagination."""
        session = get_session()
        try:
            return (
                session.query(Movie)
                .order_by(Movie.title)
                .offset(offset)
                .limit(limit)
                .all()
            )
        finally:
            session.close()

    def get_by_id(self, movie_id: int) -> Optional[Movie]:
        """Get a movie by ID."""
        session = get_session()
        try:
            return session.query(Movie).filter(Movie.id == movie_id).first()
        finally:
            session.close()

    def update_movie(self, movie_id: int, **kwargs) -> Optional[Movie]:
        """Update movie fields."""
        session = get_session()
        try:
            movie = session.query(Movie).filter(Movie.id == movie_id).first()
            if not movie:
                return None
            for key, value in kwargs.items():
                if hasattr(movie, key) and value is not None:
                    setattr(movie, key, value)
            session.commit()
            session.refresh(movie)
            return movie
        finally:
            session.close()

    def delete_movie(self, movie_id: int) -> bool:
        """Delete a movie by ID."""
        session = get_session()
        try:
            movie = session.query(Movie).filter(Movie.id == movie_id).first()
            if not movie:
                return False
            session.delete(movie)
            session.commit()
            return True
        finally:
            session.close()

    def mark_watched(self, movie_id: int, rating: Optional[float] = None, notes: Optional[str] = None) -> Optional[Movie]:
        """Mark a movie as watched with optional rating and notes."""
        updates = {"watched": 1}
        if rating is not None:
            updates["personal_rating"] = rating
        if notes is not None:
            updates["personal_notes"] = notes
        return self.update_movie(movie_id, **updates)

    def get_stats(self) -> dict:
        """Get database statistics."""
        session = get_session()
        try:
            total = session.query(Movie).count()
            watched = session.query(Movie).filter(Movie.watched == 1).count()
            return {
                "total": total,
                "watched": watched,
                "unwatched": total - watched,
            }
        finally:
            session.close()
