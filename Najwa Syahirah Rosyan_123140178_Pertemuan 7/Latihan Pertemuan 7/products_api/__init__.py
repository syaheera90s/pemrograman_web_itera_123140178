import os
from dotenv import load_dotenv
from pyramid.config import Configurator

from .models import get_engine, get_session_factory, get_tm_session


def main(global_config, **settings):
    """Konfigurasi dan inisialisasi aplikasi WSGI Pyramid untuk ProductsAPI."""
    load_dotenv()

    # Jangan timpa koneksi SQLite milik testing.ini / pytest dengan PostgreSQL .env
    is_testing = "testing.ini" in (global_config.get("__file__", "") or "")
    if not is_testing and os.getenv("DATABASE_URL"):
        settings["sqlalchemy.url"] = os.getenv("DATABASE_URL")

    with Configurator(settings=settings) as config:
        config.include("pyramid_tm")

        engine = get_engine(settings)
        session_factory = get_session_factory(engine)
        config.registry["dbsession_factory"] = session_factory

        config.add_request_method(
            lambda r: get_tm_session(session_factory, r.tm),
            "dbsession",
            reify=True,
        )

        # CORS
        config.include(".views.cors")

        # Routes
        config.add_route("health", "/api/v1/health")
        config.add_route("products", "/api/v1/products")
        config.add_route("product_detail", "/api/v1/products/{id}")

        config.scan(".views")
        return config.make_wsgi_app()
