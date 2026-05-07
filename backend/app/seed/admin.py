from app.core.database import SessionLocal
from app.core.security import hash_password
from app.modules.roles.model import Role
from app.modules.users.model import User


def seed_admin():
    db = SessionLocal()
    try:
        role = db.query(Role).filter(Role.role_name == "admin").first()
        if not role:
            raise RuntimeError("Run roles seed first")
        if not db.query(User).filter(User.username == "admin").first():
            db.add(User(name="System", surname="Admin", username="admin", password_hash=hash_password("admin123"), role_id=role.id))
            db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed_admin()
