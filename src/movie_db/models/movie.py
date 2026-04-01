"""Database models and connection."""

from datetime import datetime
from typing import Optional

from sqlalchemy import (
    Column,
    DateTime,
    Float,
    Integer,
    String,
    Text,
    create_engine,
)
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker


class Base(DeclarativeBase):
    pass


class Movie(Base):
    """Movie entity."""

    __tablename__ = "movies"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(500), nullable=False, index=True)
    original_title = Column(String(500), nullable=True)
    year = Column(Integer, nullable=True, index=True)
    genre = Column(String(200), nullable=True)
    director = Column(String(300), nullable=True)
    actors = Column(Text, nullable=True)
    plot = Column(Text, nullable=True)
    poster_url = Column(String(1000), nullable=True)
    imdb_id = Column(String(20), nullable=True, unique=True)
    imdb_rating = Column(Float, nullable=True)
    runtime_min = Column(Integer, nullable=True)
    country = Column(String(100), nullable=True)
    language = Column(String(100), nullable=True)
    personal_rating = Column(Float, nullable=True)
    personal_notes = Column(Text, nullable=True)
    watched = Column(Integer, default=0)  # 0=not watched, 1=watched
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self) -> str:
        return f"<Movie(id={self.id}, title='{self.title}', year={self.year})>"

    @property
    def display_title(self) -> str:
        """Title with year for display."""
        if self.year:
            return f"{self.title} ({self.year})"
        return self.title


# Database setup
engine = create_engine("sqlite:///movies.db", echo=False)
SessionLocal = sessionmaker(bind=engine)


def init_db() -> None:
    """Create all tables."""
    Base.metadata.create_all(engine)


def get_session() -> Session:
    """Get a new database session."""
    return SessionLocal()
