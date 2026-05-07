#!/usr/bin/env python3
"""
Script to seed the database with initial data.
Creates auth roles, users, categories, and products.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import SessionLocal
from app.modules.categories.model import Category
from app.modules.products.model import Product
from app.modules.roles.model import Role
from app.modules.users.model import User
from app.core.security import get_password_hash
from sqlalchemy import text

def seed_data():
    db = SessionLocal()

    try:
        # Create auth roles
        roles_data = [
            {"id": 1, "role_name": "ordinary_user"},
            {"id": 2, "role_name": "advanced_user"},
            {"id": 3, "role_name": "administrator"},
        ]
        for role_data in roles_data:
            role = db.query(Role).filter(Role.id == role_data["id"]).first()
            if not role:
                role = Role(**role_data)
                db.add(role)
        db.commit()
        print(f"Created auth roles (total now: {db.query(Role).count()})")

        # Create auth users
        users_data = [
            {
                "id": 1,
                "name": "Простой",
                "surname": "Пользователь",
                "username": "ordinary_user",
                "password_hash": get_password_hash("ordinaryuserpass"),
                "role_id": 1,
                "is_blocked": False,
            },
            {
                "id": 2,
                "name": "Продвинутый",
                "surname": "Пользователь",
                "username": "advanced_user",
                "password_hash": get_password_hash("advanceduserpass"),
                "role_id": 2,
                "is_blocked": False,
            },
            {
                "id": 3,
                "name": "Админ",
                "surname": "Пользователь",
                "username": "admin",
                "password_hash": get_password_hash("adminpass"),
                "role_id": 3,
                "is_blocked": False,
            },
        ]
        for user_data in users_data:
            user = db.query(User).filter(User.id == user_data["id"]).first()
            if not user:
                user = User(**user_data)
                db.add(user)
        db.commit()
        print(f"Created auth users (total now: {db.query(User).count()})")

        # Create categories
        categories_data = [
            {"id": 1, "category_name": "Еда"},
            {"id": 2, "category_name": "Вода"},
            {"id": 3, "category_name": "Вкусности"},
        ]
        for category_data in categories_data:
            category = db.query(Category).filter(Category.id == category_data["id"]).first()
            if not category:
                category = Category(**category_data)
                db.add(category)
        db.commit()
        print(f"Created categories (total now: {db.query(Category).count()})")
        # Reset the sequence to avoid conflicts
        db.execute(text("SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories))"))
        db.commit()

        # Create products
        products_data = [
            {
                "id": 1,
                "category_id": 1,
                "product_name": "Селедка",
                "description": "Селедка соленая",
                "price": 10.000,
                "common_note": "Акция",
                "special_note": "Пересоленая",
            },
            {
                "id": 2,
                "category_id": 1,
                "product_name": "Тушенка",
                "description": "Тушенка говяжья",
                "price": 20.000,
                "common_note": "Вкусная",
                "special_note": "Жилы",
            },
            {
                "id": 3,
                "category_id": 2,
                "product_name": "Сгущенка",
                "description": "В банках",
                "price": 30.000,
                "common_note": "С ключом",
                "special_note": "Вкусная",
            },
            {
                "id": 4,
                "category_id": 3,
                "product_name": "Квас",
                "description": "В бутылках",
                "price": 15.000,
                "common_note": "Вятский",
                "special_note": "Теплый",
            },
        ]
        for product_data in products_data:
            product = db.query(Product).filter(Product.id == product_data["id"]).first()
            if not product:
                product = Product(**product_data)
                db.add(product)
        db.commit()
        print(f"Created products (total now: {db.query(Product).count()})")
        # Reset the sequence to avoid conflicts
        db.execute(text("SELECT setval('products_id_seq', (SELECT MAX(id) FROM products))"))
        db.commit()

        print("Successfully seeded database with auth roles, users, categories, and products.")

    except Exception as e:
        db.rollback()
        print(f"Error seeding data: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()