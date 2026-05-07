from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import hash_password, verify_password
from app.modules.users.model import User
from app.modules.users.schemas import UserCreate, UserUpdate


def create_user(db: Session, payload: UserCreate):
    user = User(
        name=payload.name,
        surname=payload.surname,
        username=payload.username,
        password_hash=hash_password(payload.password),
        role_id=payload.role_id,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def update_user(db: Session, user_id: int, payload: UserUpdate):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    data = payload.model_dump(exclude_unset=True)
    if "password" in data:
        new_password = data.pop("password")
        old_password = data.pop("old_password", None)
        if new_password:
            if not old_password or not verify_password(old_password, user.password_hash):
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Старый пароль неверный")
            data["password_hash"] = hash_password(new_password)
    else:
        data.pop("old_password", None)
    for key, value in data.items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user


def delete_user(db: Session, user_id: int):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return False
    db.delete(user)
    db.commit()
    return True
