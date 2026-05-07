from sqlalchemy.orm import Session

from app.modules.roles.repository import get_or_create_role
from app.shared.enums import RoleName


def ensure_default_roles(db: Session):
    for role in RoleName:
        get_or_create_role(db, role.value)
