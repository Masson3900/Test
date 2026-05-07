from sqlalchemy import Column, DateTime, Integer, String, func

from app.core.database import Base


class Role(Base):
    __tablename__ = "auth_roles"

    id = Column(Integer, primary_key=True, index=True)
    role_name = Column(String, unique=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
