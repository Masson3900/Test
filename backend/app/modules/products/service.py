from sqlalchemy.orm import Session

from app.modules.products.model import Product
from app.modules.products.schemas import ProductCreate, ProductUpdate


def create_product(db: Session, payload: ProductCreate):
    obj = Product(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


def update_product(db: Session, product_id: int, payload: ProductUpdate):
    obj = db.query(Product).filter(Product.id == product_id).first()
    if not obj:
        return None
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(obj, key, value)
    db.commit()
    db.refresh(obj)
    return obj


def delete_product(db: Session, product_id: int):
    obj = db.query(Product).filter(Product.id == product_id).first()
    if not obj:
        return False
    db.delete(obj)
    db.commit()
    return True
