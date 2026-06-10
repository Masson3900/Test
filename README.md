# Product Catalog

Full-stack приложение: **FastAPI + SQLAlchemy + Alembic** на бэкенде и **React + Vite + MUI** на фронтенде.

---

## Требования

- **Python** ≥ 3.12
- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14

---

## 1. Конфигурация окружения

Скопируйте `.env.example` в нужные места и при необходимости отредактируйте значения:

```powershell
Copy-Item .env.example backend\.env
Copy-Item .env.example frontend\.env
```

Пример `backend/.env` (используется бэкендом):

```
APP_HOST=127.0.0.1
APP_PORT=8000
POSTGRES_DB=product_catalog_db
POSTGRES_USER=product_user
POSTGRES_PASSWORD=productuserpass
POSTGRES_HOST=127.0.0.1
POSTGRES_PORT=5432
JWT_SECRET=<сгенерируйте_надёжный_секрет>
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_MINUTES=10080
```

Пример `frontend/.env`:

```
VITE_API_URL=http://127.0.0.1:8000/api
VITE_APP_NAME=Product Catalog
```

---

## 2. Создание базы данных и пользователя

Выполните в `psql` под суперпользователем (`postgres`):

```sql
CREATE DATABASE product_catalog_db;
CREATE USER product_user WITH PASSWORD 'productuserpass';
GRANT ALL PRIVILEGES ON DATABASE product_catalog_db TO product_user;
\c product_catalog_db
GRANT ALL ON SCHEMA public TO product_user;
```

---

## 3. Backend — установка и запуск

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Применение миграций (Alembic)

```powershell
alembic upgrade head
```

### Наполнение данными БД

```powershell
python seed_data.py
```

### Запуск сервера

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API доступен на `http://127.0.0.1:8000`, Swagger UI — `http://127.0.0.1:8000/docs`.

Логи пишутся в `backend/logs/app.log`.

---

## 4. Frontend — установка и запуск

```powershell
cd frontend
npm install
npm run dev
```

По умолчанию Vite поднимает dev-сервер на `http://localhost:5173`. API-запросы идут на `VITE_API_URL`.


## 5. Аутентификация и роли

Бэкенд выдаёт пару токенов: `access_token` (короткий) и `refresh_token` (длинный). Frontend хранит оба в `localStorage` и автоматически обновляет `access_token` через `POST /api/auth/refresh` при получении 401.

Роли (таблица `auth_roles`):

| id | role_name        | Доступ                                        |
|----|------------------|------------------------------------------------|
| 1  | `ordinary_user`  | `/home`, CRUD товаров                          |
| 2  | `advanced_user`  | `/home`, `/categories`, CRUD товаров и категорий |
| 3  | `administrator`  | Все страницы (`/home`, `/categories`, `/users`) и весь CRUD |

После выполнения `python seed_data.py` создаются три тестовых пользователя:

| Логин            | Пароль              | Роль            |
|------------------|---------------------|-----------------|
| `ordinary_user`  | `ordinaryuserpass`  | `ordinary_user` |
| `advanced_user`  | `advanceduserpass`  | `advanced_user` |
| `admin`          | `adminpass`         | `administrator` |

---


## Структура проекта

```
Test/
├── backend/
│   ├── app/
│   │   ├── core/           # config, database, security, dependencies
│   │   ├── modules/        # auth, users, products, categories, exchange_rates, roles
│   │   ├── seed/           # вспомогательные сидеры (roles, admin)
│   │   ├── shared/         # enums, общие утилиты
│   │   └── main.py         # FastAPI app + CORS + middleware логирования
│   ├── alembic/            # миграции
│   ├── logs/               # app.log (автосоздаётся)
│   ├── seed_data.py        # основной сидер (roles, users, categories, products)
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── app/            # router, theme
    │   ├── modules/        # auth, products, categories, users, exchangeRates
    │   ├── pages/          # общие страницы (HomePage)
    │   ├── shared/         # api (axios + refresh), context (Auth, Toast), ui, utils (logger)
    │   ├── widgets/        # Layout, Header, Sidebar
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

