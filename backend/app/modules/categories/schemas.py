from pydantic import BaseModel
from datetime import datetime


class CategoryCreate(BaseModel):
    category_name: str


class CategoryOut(CategoryCreate):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
