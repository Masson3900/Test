from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.users.permissions import require_admin
from app.modules.users.repository import list_users
from app.modules.users.schemas import UserCreate, UserOut, UserUpdate
from app.modules.users.service import create_user, delete_user, update_user

router = APIRouter()


class PaginatedResponse[T]:
    def __init__(self, items: list[T], total: int, page: int, limit: int):
        self.items = items
        self.total = total
        self.page = page
        self.limit = limit
        self.total_pages = (total + limit - 1) // limit


@router.get("", dependencies=[Depends(require_admin)])
def get_users(
    q: str | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=8, ge=1, le=100),
    db: Session = Depends(get_db)
):
    users = list_users(db, q)
    total = len(users)
    offset = (page - 1) * limit
    paginated_users = users[offset:offset + limit]
    
    items = [
        {
            "id": u.id,
            "name": u.name,
            "surname": u.surname,
            "username": u.username,
            "is_blocked": u.is_blocked,
            "role_id": u.role_id,
            "role_name": u.role.role_name,
            "created_at": u.created_at,
            "updated_at": u.updated_at,
        }
        for u in paginated_users
    ]
    
    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit
    }


@router.post("", response_model=UserOut, dependencies=[Depends(require_admin)])
def post_user(payload: UserCreate, db: Session = Depends(get_db)):
    u = create_user(db, payload)
    return {**u.__dict__, "role_name": u.role.role_name, "created_at": u.created_at, "updated_at": u.updated_at}


@router.patch("/{user_id}", response_model=UserOut, dependencies=[Depends(require_admin)])
def patch_user(user_id: int, payload: UserUpdate, db: Session = Depends(get_db)):
    u = update_user(db, user_id, payload)
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    return {**u.__dict__, "role_name": u.role.role_name, "created_at": u.created_at, "updated_at": u.updated_at}


@router.delete("/{user_id}", dependencies=[Depends(require_admin)])
def remove_user(user_id: int, db: Session = Depends(get_db)):
    if not delete_user(db, user_id):
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Deleted"}
