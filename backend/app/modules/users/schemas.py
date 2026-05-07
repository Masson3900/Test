from pydantic import BaseModel
from datetime import datetime


class UserBase(BaseModel):
    name: str
    surname: str
    username: str
    role_id: int


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    name: str | None = None
    surname: str | None = None
    role_id: int | None = None
    password: str | None = None
    old_password: str | None = None
    is_blocked: bool | None = None


class UserOut(UserBase):
    id: int
    is_blocked: bool
    role_name: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
