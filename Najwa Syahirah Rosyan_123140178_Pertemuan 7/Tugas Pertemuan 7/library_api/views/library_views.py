from marshmallow import ValidationError
from pyramid.response import Response
from pyramid.view import view_config

from ..schemas import AuthorSchema, AuthorUpdateSchema, BookSchema, BookUpdateSchema
from ..services import AuthorService, BookService

author_schema = AuthorSchema()
authors_schema = AuthorSchema(many=True)
author_update_schema = AuthorUpdateSchema()

book_schema = BookSchema()
books_schema = BookSchema(many=True)
book_update_schema = BookUpdateSchema()


@view_config(route_name="health", request_method="GET", renderer="json")
def health_check(request):
    return {"status": "ok", "service": "LibraryAPI"}


@view_config(route_name="authors", request_method="OPTIONS")
@view_config(route_name="author_detail", request_method="OPTIONS")
@view_config(route_name="books", request_method="OPTIONS")
@view_config(route_name="book_detail", request_method="OPTIONS")
def options_handler(request):
    return Response(status=204)


# --- Authors CRUD ---
@view_config(route_name="authors", request_method="GET", renderer="json")
def list_authors(request):
    search = request.params.get("search")
    authors = AuthorService.list_authors(request.dbsession, search=search)
    return {"data": authors_schema.dump(authors)}


@view_config(route_name="authors", request_method="POST", renderer="json")
def create_author(request):
    try:
        data = author_schema.load(request.json_body)
        author = AuthorService.create_author(request.dbsession, data)
        request.response.status = 201
        return {"message": "Author berhasil dibuat", "data": author_schema.dump(author)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}
    except Exception:
        request.response.status = 400
        return {"error": "Payload JSON tidak valid"}


@view_config(route_name="author_detail", request_method="GET", renderer="json")
def get_author(request):
    author = AuthorService.get_author(request.dbsession, int(request.matchdict["id"]))
    if not author:
        request.response.status = 404
        return {"error": "Author tidak ditemukan"}
    return {"data": author_schema.dump(author)}


@view_config(route_name="author_detail", request_method="PUT", renderer="json")
@view_config(route_name="author_detail", request_method="PATCH", renderer="json")
def update_author(request):
    author = AuthorService.get_author(request.dbsession, int(request.matchdict["id"]))
    if not author:
        request.response.status = 404
        return {"error": "Author tidak ditemukan"}
    try:
        data = author_update_schema.load(request.json_body)
        updated = AuthorService.update_author(request.dbsession, author, data)
        return {"message": "Author berhasil diperbarui", "data": author_schema.dump(updated)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}


@view_config(route_name="author_detail", request_method="DELETE", renderer="json")
def delete_author(request):
    author = AuthorService.get_author(request.dbsession, int(request.matchdict["id"]))
    if not author:
        request.response.status = 404
        return {"error": "Author tidak ditemukan"}
    AuthorService.soft_delete_author(request.dbsession, author)
    return {"message": "Author berhasil dihapus"}


# --- Books CRUD ---
@view_config(route_name="books", request_method="GET", renderer="json")
def list_books(request):
    author_id_raw = request.params.get("author_id")
    author_id = int(author_id_raw) if author_id_raw else None
    books = BookService.list_books(request.dbsession, author_id=author_id)
    return {"data": books_schema.dump(books)}


@view_config(route_name="books", request_method="POST", renderer="json")
def create_book(request):
    try:
        data = book_schema.load(request.json_body)
        book = BookService.create_book(request.dbsession, data)
        request.response.status = 201
        return {"message": "Buku berhasil dibuat", "data": book_schema.dump(book)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except LookupError as err:
        request.response.status = 404
        return {"error": str(err)}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}
    except Exception:
        request.response.status = 400
        return {"error": "Payload JSON tidak valid"}


@view_config(route_name="book_detail", request_method="GET", renderer="json")
def get_book(request):
    book = BookService.get_book(request.dbsession, int(request.matchdict["id"]))
    if not book:
        request.response.status = 404
        return {"error": "Buku tidak ditemukan"}
    return {"data": book_schema.dump(book)}


@view_config(route_name="book_detail", request_method="PUT", renderer="json")
@view_config(route_name="book_detail", request_method="PATCH", renderer="json")
def update_book(request):
    book = BookService.get_book(request.dbsession, int(request.matchdict["id"]))
    if not book:
        request.response.status = 404
        return {"error": "Buku tidak ditemukan"}
    try:
        data = book_update_schema.load(request.json_body)
        updated = BookService.update_book(request.dbsession, book, data)
        return {"message": "Buku berhasil diperbarui", "data": book_schema.dump(updated)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except LookupError as err:
        request.response.status = 404
        return {"error": str(err)}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}


@view_config(route_name="book_detail", request_method="DELETE", renderer="json")
def delete_book(request):
    book = BookService.get_book(request.dbsession, int(request.matchdict["id"]))
    if not book:
        request.response.status = 404
        return {"error": "Buku tidak ditemukan"}
    BookService.soft_delete_book(request.dbsession, book)
    return {"message": "Buku berhasil dihapus"}
