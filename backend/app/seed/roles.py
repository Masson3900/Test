from app.core.database import Base, SessionLocal, engine
from app.modules.roles.service import ensure_default_roles


def seed_roles():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        ensure_default_roles(db)
    finally:
        db.close()


if __name__ == "__main__":
    seed_roles()
