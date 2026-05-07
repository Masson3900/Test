from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import create_access_token, create_refresh_token, verify_password
from app.modules.users.model import User


def login(db: Session, username: str, password: str):
    user = db.query(User).filter(User.username == username).first()
    if not user or user.is_blocked or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid username or password")

    role_name = user.role.role_name
    return {
        "access_token": create_access_token(subject=user.username, role=role_name),
        "refresh_token": create_refresh_token(subject=user.username, role=role_name),
        "role": role_name,
        "username": user.username,
        "name": user.name,
        "surname": user.surname,
    }
