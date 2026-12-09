from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from ..models import Author, Book


class AuthorService:
    """Service layer untuk logika bisnis entitas Author."""

    @staticmethod
    def list_authors(db: Session, search: str | None = None) -> list[Author]:
        stmt = (
            select(Author)
            .options(selectinload(Author.books))
            .where(Author.is_active.is_(True))
            .order_by(Author.id.desc())
        )
        if search:
            stmt = stmt.where(Author.name.ilike(f"%{search}%"))
        return list(db.scalars(stmt).all())

    @staticmethod
    def get_author(db: Session, author_id: int) -> Author | None:
        stmt = (
            select(Author)
            .options(selectinload(Author.books))
            .where(Author.id == author_id, Author.is_active.is_(True))
        )
        return db.scalars(stmt).first()

    @staticmethod
    def create_author(db: Session, data: dict) -> Author:
        existing = db.scalars(select(Author).where(Author.email == data["email"])).first()
        if existing:
            raise ValueError(f"Email '{data['email']}' sudah terdaftar.")
        author = Author(**data)
        db.add(author)
        db.flush()
        return author

    @staticmethod
    def update_author(db: Session, author: Author, data: dict) -> Author:
        if "email" in data and data["email"] != author.email:
            existing = db.scalars(select(Author).where(Author.email == data["email"])).first()
            if existing:
                raise ValueError(f"Email '{data['email']}' sudah digunakan penulis lain.")
        for key, value in data.items():
            setattr(author, key, value)
        db.flush()
        return author

    @staticmethod
    def soft_delete_author(db: Session, author: Author) -> None:
        author.is_active = False
        db.flush()


class BookService:
    """Service layer untuk logika bisnis entitas Book."""

    @staticmethod
    def list_books(db: Session, author_id: int | None = None) -> list[Book]:
        stmt = (
            select(Book)
            .options(selectinload(Book.author))
            .where(Book.is_active.is_(True))
            .order_by(Book.id.desc())
        )
        if author_id is not None:
            stmt = stmt.where(Book.author_id == author_id)
        return list(db.scalars(stmt).all())

    @staticmethod
    def get_book(db: Session, book_id: int) -> Book | None:
        stmt = (
            select(Book)
            .options(selectinload(Book.author))
            .where(Book.id == book_id, Book.is_active.is_(True))
        )
        return db.scalars(stmt).first()

    @staticmethod
    def create_book(db: Session, data: dict) -> Book:
        author = AuthorService.get_author(db, data["author_id"])
        if not author:
            raise LookupError(f"Author dengan id {data['author_id']} tidak ditemukan.")
        existing = db.scalars(select(Book).where(Book.isbn == data["isbn"])).first()
        if existing:
            raise ValueError(f"ISBN '{data['isbn']}' sudah terdaftar.")
        book = Book(**data)
        db.add(book)
        db.flush()
        db.refresh(book)
        return book

    @staticmethod
    def update_book(db: Session, book: Book, data: dict) -> Book:
        if "author_id" in data:
            author = AuthorService.get_author(db, data["author_id"])
            if not author:
                raise LookupError(f"Author dengan id {data['author_id']} tidak ditemukan.")
        if "isbn" in data and data["isbn"] != book.isbn:
            existing = db.scalars(select(Book).where(Book.isbn == data["isbn"])).first()
            if existing:
                raise ValueError(f"ISBN '{data['isbn']}' sudah digunakan buku lain.")
        for key, value in data.items():
            setattr(book, key, value)
        db.flush()
        db.refresh(book)
        return book

    @staticmethod
    def soft_delete_book(db: Session, book: Book) -> None:
        book.is_active = False
        db.flush()
