"""init

Revision ID: 0001
Revises:
Create Date: 2026-04-29
"""

from alembic import op
import sqlalchemy as sa

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table("auth_roles", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("role_name", sa.String(), nullable=False, unique=True))
    op.create_table("categories", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("category_name", sa.String(), nullable=False, unique=True))
    op.create_table(
        "auth_users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("name", sa.String(), nullable=False),
        sa.Column("surname", sa.String(), nullable=False),
        sa.Column("username", sa.String(), nullable=False, unique=True),
        sa.Column("password_hash", sa.String(), nullable=False),
        sa.Column("role_id", sa.Integer(), sa.ForeignKey("auth_roles.id"), nullable=False),
        sa.Column("is_blocked", sa.Boolean(), nullable=False, server_default=sa.false()),
    )
    op.create_table(
        "products",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("product_name", sa.String(), nullable=False),
        sa.Column("category_id", sa.Integer(), sa.ForeignKey("categories.id"), nullable=False),
        sa.Column("description", sa.String(), nullable=True),
        sa.Column("price", sa.Float(), nullable=False),
        sa.Column("common_note", sa.String(), nullable=True),
        sa.Column("special_note", sa.String(), nullable=True),
    )


def downgrade() -> None:
    op.drop_table("products")
    op.drop_table("auth_users")
    op.drop_table("categories")
    op.drop_table("auth_roles")
