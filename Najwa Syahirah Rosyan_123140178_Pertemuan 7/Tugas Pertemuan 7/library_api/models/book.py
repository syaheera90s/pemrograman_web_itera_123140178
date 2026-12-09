from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import TimestampMixin
from .meta import Base


class Book(Base, TimestampMixin):
    """Model ORM untuk tabel books (memiliki ForeignKey ke authors.id)."""

    __tablename__ = "books"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    isbn: Mapped[str] = mapped_column(String(30), unique=True, nullable=False, index=True)
    published_year: Mapped[int] = mapped_column(Integer, nullable=False)
    stock: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    author_id: Mapped[int] = mapped_column(ForeignKey("authors.id"), nullable=False, index=True)

    author: Mapped["Author"] = relationship("Author", back_populates="books")
