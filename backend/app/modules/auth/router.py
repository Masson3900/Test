from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from jose import JWTError, jwt
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.security import create_access_token, create_refresh_token
from app.modules.auth.schemas import TokenResponse
from app.modules.auth.service import login
from app.modules.users.model import User

router = APIRouter()


class RefreshRequest(BaseModel):
    refresh_token: str


class RefreshResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


@router.post("/login", response_model=TokenResponse)
def login_route(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    return login(db=db, username=form_data.username, password=form_data.password)


@router.post("/refresh", response_model=RefreshResponse)
def refresh_route(payload: RefreshRequest, db: Session = Depends(get_db)):
    invalid = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
    try:
        data = jwt.decode(payload.refresh_token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
    except JWTError as exc:
        raise invalid from exc

    if data.get("type") != "refresh":
        raise invalid

    username = data.get("sub")
    if not username:
        raise invalid

    user = db.query(User).filter(User.username == username).first()
    if not user or user.is_blocked:
        raise invalid

    role_name = user.role.role_name
    return {
        "access_token": create_access_token(subject=username, role=role_name),
        "refresh_token": create_refresh_token(subject=username, role=role_name),
    }
