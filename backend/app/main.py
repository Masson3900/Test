import logging
import time
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.modules.auth.router import router as auth_router
from app.modules.products.router import router as products_router
from app.modules.categories.router import router as categories_router
from app.modules.users.router import router as users_router
from app.modules.exchange_rates.router import router as exchange_rates_router

LOG_DIR = Path(__file__).resolve().parent.parent / "logs"
LOG_DIR.mkdir(exist_ok=True)
LOG_FILE = LOG_DIR / "app.log"

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    handlers=[
        logging.FileHandler(LOG_FILE, encoding="utf-8"),
        logging.StreamHandler(),
    ],
)
logger = logging.getLogger("app")

app = FastAPI(title='Product Catalog')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000', 'http://127.0.0.1:3000'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
    expose_headers=['*'],
)


@app.middleware("http")
async def log_requests(request: Request, call_next):
    start = time.time()
    logger.info(f"--> {request.method} {request.url.path}{('?' + request.url.query) if request.url.query else ''}")
    try:
        response = await call_next(request)
    except Exception as exc:
        logger.exception(f"!! {request.method} {request.url.path} raised: {exc}")
        raise
    elapsed_ms = (time.time() - start) * 1000
    logger.info(f"<-- {request.method} {request.url.path} {response.status_code} ({elapsed_ms:.1f}ms)")
    return response

app.include_router(auth_router, prefix='/api/auth', tags=['auth'])
app.include_router(products_router, prefix='/api/products', tags=['products'])
app.include_router(categories_router, prefix='/api/categories', tags=['categories'])
app.include_router(users_router, prefix='/api/users', tags=['users'])
app.include_router(exchange_rates_router, prefix='/api/exchange-rates', tags=['exchange-rates'])


@app.get('/api/health')
def health() -> dict:
    return {'status': 'ok'}
