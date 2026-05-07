from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.modules.categories.repository import list_categories
from app.modules.categories.schemas import CategoryCreate, CategoryOut
from app.modules.categories.service import create_category, delete_category, update_category
from app.modules.users.permissions import require_power_or_admin

router = APIRouter()


@router.get("", dependencies=[Depends(get_current_user)])
def get_categories(
    q: str | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=8, ge=1, le=100),
    db: Session = Depends(get_db)
):
    categories = list_categories(db, q)
    total = len(categories)
    offset = (page - 1) * limit
    paginated_categories = categories[offset:offset + limit]
    
    return {
        "items": paginated_categories,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit
    }


@router.post("", response_model=CategoryOut, dependencies=[Depends(require_power_or_admin)])
def post_category(payload: CategoryCreate, db: Session = Depends(get_db)):
    try:
        return create_category(db, payload)
    except Exception as e:
        if "unique constraint" in str(e).lower():
            raise HTTPException(status_code=400, detail="Category with this name already exists")
        raise


@router.put("/{category_id}", response_model=CategoryOut, dependencies=[Depends(require_power_or_admin)])
def put_category(category_id: int, payload: CategoryCreate, db: Session = Depends(get_db)):
    try:
        obj = update_category(db, category_id, payload)
        if not obj:
            raise HTTPException(status_code=404, detail="Category not found")
        return obj
    except HTTPException:
        raise
    except Exception as e:
        if "unique constraint" in str(e).lower():
            raise HTTPException(status_code=400, detail="Category with this name already exists")
        raise


@router.delete("/{category_id}", dependencies=[Depends(require_power_or_admin)])
def remove_category(category_id: int, db: Session = Depends(get_db)):
    if not delete_category(db, category_id):
        raise HTTPException(status_code=404, detail="Category not found")
    return {"message": "Deleted"}
