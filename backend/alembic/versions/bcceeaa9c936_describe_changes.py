"""describe changes

Revision ID: bcceeaa9c936
Revises: 0001
Create Date: 2026-05-03 18:16:09.690424
"""

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'bcceeaa9c936'
down_revision = '0001'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("auth_roles", sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))
    op.add_column("auth_roles", sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))

    op.add_column("auth_users", sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))
    op.add_column("auth_users", sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))

    op.add_column("categories", sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))
    op.add_column("categories", sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))

    op.add_column("products", sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))
    op.add_column("products", sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False))

    op.execute(
        """
        CREATE OR REPLACE FUNCTION set_updated_at()
        RETURNS TRIGGER AS $$
        BEGIN
            NEW.updated_at = now();
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
        """
    )
    op.execute(
        """
        CREATE TRIGGER auth_roles_set_updated_at
        BEFORE UPDATE ON auth_roles
        FOR EACH ROW
        EXECUTE FUNCTION set_updated_at();
        """
    )
    op.execute(
        """
        CREATE TRIGGER auth_users_set_updated_at
        BEFORE UPDATE ON auth_users
        FOR EACH ROW
        EXECUTE FUNCTION set_updated_at();
        """
    )
    op.execute(
        """
        CREATE TRIGGER categories_set_updated_at
        BEFORE UPDATE ON categories
        FOR EACH ROW
        EXECUTE FUNCTION set_updated_at();
        """
    )
    op.execute(
        """
        CREATE TRIGGER products_set_updated_at
        BEFORE UPDATE ON products
        FOR EACH ROW
        EXECUTE FUNCTION set_updated_at();
        """
    )


def downgrade() -> None:
    op.execute("DROP TRIGGER IF EXISTS products_set_updated_at ON products")
    op.execute("DROP TRIGGER IF EXISTS categories_set_updated_at ON categories")
    op.execute("DROP TRIGGER IF EXISTS auth_users_set_updated_at ON auth_users")
    op.execute("DROP TRIGGER IF EXISTS auth_roles_set_updated_at ON auth_roles")
    op.execute("DROP FUNCTION IF EXISTS set_updated_at")

    op.drop_column("products", "updated_at")
    op.drop_column("products", "created_at")

    op.drop_column("categories", "updated_at")
    op.drop_column("categories", "created_at")

    op.drop_column("auth_users", "updated_at")
    op.drop_column("auth_users", "created_at")

    op.drop_column("auth_roles", "updated_at")
    op.drop_column("auth_roles", "created_at")
