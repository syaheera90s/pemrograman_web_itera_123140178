from sqlalchemy import select
from sqlalchemy.orm import Session

from ..models.product import Product


class ProductService:
    """Service layer untuk logika bisnis pengelolaan produk."""

    @staticmethod
    def list_products(db: Session, search: str | None = None) -> list[Product]:
        stmt = select(Product).where(Product.is_active.is_(True)).order_by(Product.id.desc())
        if search:
            pattern = f"%{search}%"
            stmt = stmt.where(Product.name.ilike(pattern) | Product.sku.ilike(pattern))
        return list(db.scalars(stmt).all())

    @staticmethod
    def get_product(db: Session, product_id: int) -> Product | None:
        stmt = select(Product).where(Product.id == product_id, Product.is_active.is_(True))
        return db.scalars(stmt).first()

    @staticmethod
    def get_by_sku(db: Session, sku: str) -> Product | None:
        stmt = select(Product).where(Product.sku == sku)
        return db.scalars(stmt).first()

    @staticmethod
    def create_product(db: Session, data: dict) -> Product:
        if ProductService.get_by_sku(db, data["sku"]):
            raise ValueError(f"SKU '{data['sku']}' sudah terdaftar.")
        product = Product(**data)
        db.add(product)
        db.flush()
        return product

    @staticmethod
    def update_product(db: Session, product: Product, data: dict) -> Product:
        if "sku" in data and data["sku"] != product.sku:
            if ProductService.get_by_sku(db, data["sku"]):
                raise ValueError(f"SKU '{data['sku']}' sudah digunakan produk lain.")
        for key, value in data.items():
            setattr(product, key, value)
        db.flush()
        return product

    @staticmethod
    def soft_delete_product(db: Session, product: Product) -> None:
        product.is_active = False
        db.flush()
