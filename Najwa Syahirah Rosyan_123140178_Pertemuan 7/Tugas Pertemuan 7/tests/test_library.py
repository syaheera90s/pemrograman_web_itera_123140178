import pytest
from webtest import TestApp

from library_api import main
from library_api.models.meta import Base


@pytest.fixture
def testapp():
    settings = {"sqlalchemy.url": "sqlite:///:memory:"}
    app = main({"__file__": "testing.ini"}, **settings)
    engine = app.registry["dbsession_factory"].kw["bind"]
    Base.metadata.create_all(engine)
    yield TestApp(app)
    Base.metadata.drop_all(engine)


def test_health_check(testapp):
    res = testapp.get("/api/v1/health", status=200)
    assert res.json["status"] == "ok"
    assert res.json["service"] == "LibraryAPI"


def test_author_crud(testapp):
    res = testapp.post_json(
        "/api/v1/authors",
        {"name": "Tere Liye", "email": "tere@example.com", "bio": "Penulis novel Indonesia"},
        status=201,
    )
    author_id = res.json["data"]["id"]
    assert res.json["data"]["name"] == "Tere Liye"

    list_res = testapp.get("/api/v1/authors", status=200)
    assert len(list_res.json["data"]) == 1

    upd_res = testapp.put_json(f"/api/v1/authors/{author_id}", {"bio": "Penulis produktif"}, status=200)
    assert upd_res.json["data"]["bio"] == "Penulis produktif"

    testapp.delete(f"/api/v1/authors/{author_id}", status=200)
    testapp.get(f"/api/v1/authors/{author_id}", status=404)


def test_book_crud_and_relation(testapp):
    author_res = testapp.post_json(
        "/api/v1/authors",
        {"name": "Andrea Hirata", "email": "andrea@example.com"},
        status=201,
    )
    author_id = author_res.json["data"]["id"]

    book_res = testapp.post_json(
        "/api/v1/books",
        {
            "title": "Laskar Pelangi",
            "isbn": "978-979-3062-79-2",
            "published_year": 2005,
            "stock": 5,
            "author_id": author_id,
        },
        status=201,
    )
    book_id = book_res.json["data"]["id"]
    assert book_res.json["data"]["author"]["name"] == "Andrea Hirata"

    detail_res = testapp.get(f"/api/v1/books/{book_id}", status=200)
    assert detail_res.json["data"]["title"] == "Laskar Pelangi"

    # Author tidak ditemukan harus 404
    testapp.post_json(
        "/api/v1/books",
        {
            "title": "Buku Tanpa Penulis",
            "isbn": "978-000-0000-00-0",
            "published_year": 2024,
            "author_id": 9999,
        },
        status=404,
    )
