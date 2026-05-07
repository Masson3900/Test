from sqlalchemy.orm import Session

from app.modules.roles.model import Role


def get_or_create_role(db: Session, role_name: str) -> Role:
    role = db.query(Role).filter(Role.role_name == role_name).first()
    if role:
        return role
    role = Role(role_name=role_name)
    db.add(role)
    db.commit()
    db.refresh(role)
    return role
