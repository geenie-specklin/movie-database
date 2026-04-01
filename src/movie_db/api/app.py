"""FastAPI application for the movie database."""

from typing import Optional

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from movie_db.models import init_db
from movie_db.services import MovieService

app = FastAPI(
    title="Filmdatenbank",
    description="Movie Database Manager API",
    version="0.1.0",
)

service = MovieService()


class MovieCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=500)
    year: Optional[int] = Field(None, ge=1888, le=2100)
    genre: Optional[str] = None
    director: Optional[str] = None
    actors: Optional[str] = None
    plot: Optional[str] = None
    imdb_id: Optional[str] = None
    imdb_rating: Optional[float] = Field(None, ge=0, le=10)
    runtime_min: Optional[int] = Field(None, ge=0)
    poster_url: Optional[str] = None
    country: Optional[str] = None
    language: Optional[str] = None
    personal_rating: Optional[float] = Field(None, ge=0, le=10)
    personal_notes: Optional[str] = None


class MovieUpdate(BaseModel):
    title: Optional[str] = None
    year: Optional[int] = None
    genre: Optional[str] = None
    director: Optional[str] = None
    actors: Optional[str] = None
    plot: Optional[str] = None
    personal_rating: Optional[float] = None
    personal_notes: Optional[str] = None
    watched: Optional[int] = None


class MovieResponse(BaseModel):
    id: int
    title: str
    year: Optional[int]
    genre: Optional[str]
    director: Optional[str]
    imdb_rating: Optional[float]
    personal_rating: Optional[float]
    watched: int

    class Config:
        from_attributes = True


@app.on_event("startup")
def startup():
    init_db()


@app.get("/", summary="Health check")
def root():
    return {"status": "ok", "service": "Filmdatenbank"}


@app.post("/movies", response_model=MovieResponse, status_code=201)
def create_movie(movie: MovieCreate):
    """Add a new movie."""
    return service.add_movie(**movie.model_dump())


@app.get("/movies", response_model=list[MovieResponse])
def list_movies(q: Optional[str] = None, limit: int = 50, offset: int = 0):
    """List or search movies."""
    if q:
        return service.search(q, limit=limit)
    return service.get_all(limit=limit, offset=offset)


@app.get("/movies/{movie_id}", response_model=MovieResponse)
def get_movie(movie_id: int):
    """Get a specific movie."""
    movie = service.get_by_id(movie_id)
    if not movie:
        raise HTTPException(404, "Movie not found")
    return movie


@app.patch("/movies/{movie_id}", response_model=MovieResponse)
def update_movie(movie_id: int, update: MovieUpdate):
    """Update a movie."""
    movie = service.update_movie(movie_id, **update.model_dump(exclude_unset=True))
    if not movie:
        raise HTTPException(404, "Movie not found")
    return movie


@app.delete("/movies/{movie_id}", status_code=204)
def delete_movie(movie_id: int):
    """Delete a movie."""
    if not service.delete_movie(movie_id):
        raise HTTPException(404, "Movie not found")


@app.get("/stats")
def stats():
    """Get database statistics."""
    return service.get_stats()
