from sqlalchemy.orm import Session

from app.modules.users.model import User


def list_users(db: Session, q: str | None = None):
    query = db.query(User)
    if q:
        query = query.filter(
            (User.name.ilike(f"%{q}%")) | (User.surname.ilike(f"%{q}%"))
        )
    return query.order_by(User.id.desc()).all()
