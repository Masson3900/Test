from sqlalchemy.orm import Session

from app.modules.products.model import Product


def list_products(db: Session, q: str | None = None):
    query = db.query(Product)
    if q:
        query = query.filter(Product.product_name.ilike(f"%{q}%"))
    return query.order_by(Product.id.desc()).all()
