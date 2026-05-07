from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.modules.products.repository import list_products
from app.modules.products.schemas import ProductCreate, ProductOut, ProductUpdate
from app.modules.products.service import create_product, delete_product, update_product
from app.modules.users.permissions import require_power_or_admin

router = APIRouter()


@router.get("")
def get_products(
    q: str | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=8, ge=1, le=100),
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    products = list_products(db, q)
    total = len(products)
    offset = (page - 1) * limit
    paginated_products = products[offset:offset + limit]
    
    items = []
    for p in paginated_products:
        items.append(
            {
                "id": p.id,
                "product_name": p.product_name,
                "category_id": p.category_id,
                "category_name": p.category.category_name,
                "description": p.description,
                "price": p.price,
                "common_note": p.common_note,
                "special_note": p.special_note,
            }
        )
    
    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit
    }


@router.post("", response_model=ProductOut, dependencies=[Depends(get_current_user)])
def post_product(payload: ProductCreate, db: Session = Depends(get_db)):
    obj = create_product(db, payload)
    return {**obj.__dict__, "category_name": obj.category.category_name}


@router.patch("/{product_id}", response_model=ProductOut, dependencies=[Depends(get_current_user)])
def patch_product(product_id: int, payload: ProductUpdate, db: Session = Depends(get_db)):
    obj = update_product(db, product_id, payload)
    if not obj:
        raise HTTPException(status_code=404, detail="Product not found")
    return {**obj.__dict__, "category_name": obj.category.category_name}


@router.delete("/{product_id}", dependencies=[Depends(get_current_user)])
def remove_product(product_id: int, db: Session = Depends(get_db)):
    if not delete_product(db, product_id):
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Deleted"}
