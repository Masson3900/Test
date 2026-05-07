from sqlalchemy.orm import Session

from app.modules.categories.model import Category


def list_categories(db: Session, q: str | None = None):
    query = db.query(Category)
    if q:
        query = query.filter(Category.category_name.ilike(f"%{q}%"))
    return query.order_by(Category.id.desc()).all()
