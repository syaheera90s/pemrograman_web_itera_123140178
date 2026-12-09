import pytest
from webtest import TestApp

from products_api import main
from products_api.models.meta import Base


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


def test_create_and_list_product(testapp):
    payload = {
        "name": "Mechanical Keyboard",
        "sku": "KB-001",
        "description": "Keyboard 75% hot-swappable",
        "price": 750000,
        "stock": 15,
    }
    res = testapp.post_json("/api/v1/products", payload, status=201)
    assert res.json["data"]["sku"] == "KB-001"

    list_res = testapp.get("/api/v1/products", status=200)
    assert len(list_res.json["data"]) == 1
    assert list_res.json["data"][0]["name"] == "Mechanical Keyboard"


def test_update_and_delete_product(testapp):
    created = testapp.post_json(
        "/api/v1/products",
        {"name": "Mouse Gaming", "sku": "MS-001", "price": 350000, "stock": 10},
        status=201,
    )
    pid = created.json["data"]["id"]

    upd = testapp.put_json(f"/api/v1/products/{pid}", {"price": 325000}, status=200)
    assert upd.json["data"]["price"] == 325000.0

    testapp.delete(f"/api/v1/products/{pid}", status=200)
    testapp.get(f"/api/v1/products/{pid}", status=404)
