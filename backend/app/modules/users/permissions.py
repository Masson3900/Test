from fastapi import Depends, HTTPException

from app.core.dependencies import get_current_user
from app.shared.enums import RoleName


def require_admin(user=Depends(get_current_user)):
    if user.role.role_name != RoleName.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admins only")
    return user


def require_power_or_admin(user=Depends(get_current_user)):
    if user.role.role_name not in {RoleName.POWER_USER.value, RoleName.ADMIN.value}:
        raise HTTPException(status_code=403, detail="Advanced user or admin required")
    return user
