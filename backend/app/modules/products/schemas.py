from pydantic import BaseModel


class ProductCreate(BaseModel):
    product_name: str
    category_id: int
    description: str = ""
    price: float
    common_note: str = ""
    special_note: str = ""


class ProductUpdate(BaseModel):
    product_name: str | None = None
    category_id: int | None = None
    description: str | None = None
    price: float | None = None
    common_note: str | None = None
    special_note: str | None = None


class ProductOut(ProductCreate):
    id: int
    category_name: str

    class Config:
        from_attributes = True
