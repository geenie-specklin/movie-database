"""Tests for movie service."""

import os
import tempfile

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from movie_db.models import Base
from movie_db.services import MovieService


@pytest.fixture(autouse=True)
def setup_db(monkeypatch, tmp_path):
    """Set up a temporary database for each test."""
    db_path = tmp_path / "test.db"
    engine = create_engine(f"sqlite:///{db_path}")
    Base.metadata.create_all(engine)
    TestSession = sessionmaker(bind=engine)

    monkeypatch.setattr("movie_db.models.movie.engine", engine)
    monkeypatch.setattr("movie_db.models.movie.SessionLocal", TestSession)
    yield


@pytest.fixture
def service():
    return MovieService()


class TestMovieService:
    def test_add_movie(self, service):
        movie = service.add_movie(title="Inception", year=2010, genre="Sci-Fi")
        assert movie.id is not None
        assert movie.title == "Inception"
        assert movie.year == 2010

    def test_search(self, service):
        service.add_movie(title="Inception", year=2010, genre="Sci-Fi")
        service.add_movie(title="Interstellar", year=2014, genre="Sci-Fi")

        results = service.search("In")
        assert len(results) == 2

        results = service.search("Nolan")
        assert len(results) == 0

    def test_get_all(self, service):
        service.add_movie(title="Film A")
        service.add_movie(title="Film B")
        movies = service.get_all()
        assert len(movies) == 2

    def test_update_movie(self, service):
        movie = service.add_movie(title="Test")
        updated = service.update_movie(movie.id, genre="Drama", year=2020)
        assert updated.genre == "Drama"
        assert updated.year == 2020

    def test_delete_movie(self, service):
        movie = service.add_movie(title="ToDelete")
        assert service.delete_movie(movie.id) is True
        assert service.get_by_id(movie.id) is None

    def test_mark_watched(self, service):
        movie = service.add_movie(title="WatchTest")
        result = service.mark_watched(movie.id, rating=8.5, notes="Great!")
        assert result.watched == 1
        assert result.personal_rating == 8.5

    def test_stats(self, service):
        service.add_movie(title="A")
        service.add_movie(title="B")
        service.mark_watched(1)
        stats = service.get_stats()
        assert stats["total"] == 2
        assert stats["watched"] == 1
        assert stats["unwatched"] == 1
