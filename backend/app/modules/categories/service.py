from sqlalchemy.orm import Session

from app.modules.categories.model import Category
from app.modules.categories.schemas import CategoryCreate
from app.modules.products.model import Product


def create_category(db: Session, payload: CategoryCreate):
    obj = Category(category_name=payload.category_name)
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


def update_category(db: Session, category_id: int, payload: CategoryCreate):
    obj = db.query(Category).filter(Category.id == category_id).first()
    if not obj:
        return None
    obj.category_name = payload.category_name
    db.commit()
    db.refresh(obj)
    return obj


def delete_category(db: Session, category_id: int):
    obj = db.query(Category).filter(Category.id == category_id).first()
    if not obj:
        return False
    # Delete related products
    db.query(Product).filter(Product.category_id == category_id).delete()
    db.delete(obj)
    db.commit()
    return True
