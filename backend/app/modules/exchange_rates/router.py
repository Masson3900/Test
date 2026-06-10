import asyncio
import logging
import time

import httpx
from fastapi import APIRouter, HTTPException, Response

router = APIRouter()
logger = logging.getLogger("app")

NBRB_API_URL = "https://api.nbrb.by/exrates/rates/USD?parammode=2"
NBRB_API_URL_FALLBACK = "https://www.nbrb.by/api/exrates/rates/USD?parammode=2"
REQUEST_TIMEOUT = 5.0
CACHE_TTL_SECONDS = 60 * 60  # 1 hour

_rate_cache: dict = {"data": None, "expires_at": 0.0}
_cache_lock = asyncio.Lock()


async def _fetch_rate(url: str) -> dict:
    async with httpx.AsyncClient(timeout=REQUEST_TIMEOUT) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()


@router.get("/usd-rate")
async def get_usd_rate(response: Response):
    """Get current USD to BYN exchange rate from National Bank of Belarus.

    Result is cached in-process for CACHE_TTL_SECONDS to avoid hitting NBRB
    on every request and to gracefully serve stale data when the upstream
    is briefly unavailable.
    """
    now = time.time()
    if _rate_cache["data"] is not None and _rate_cache["expires_at"] > now:
        response.headers["Cache-Control"] = f"public, max-age={int(_rate_cache['expires_at'] - now)}"
        response.headers["X-Cache"] = "HIT"
        return _rate_cache["data"]

    last_error: Exception | None = None
    for url in (NBRB_API_URL, NBRB_API_URL_FALLBACK):
        try:
            async with _cache_lock:
                # Double-checked: another coroutine may have refreshed cache while we waited.
                now = time.time()
                if _rate_cache["data"] is not None and _rate_cache["expires_at"] > now:
                    response.headers["Cache-Control"] = f"public, max-age={int(_rate_cache['expires_at'] - now)}"
                    response.headers["X-Cache"] = "HIT"
                    return _rate_cache["data"]
                data = await _fetch_rate(url)
            result = {
                "rate": data["Cur_OfficialRate"],
                "scale": data["Cur_Scale"],
                "date": data["Date"],
                "currency": data.get("Cur_Abbreviation", "USD"),
            }
            _rate_cache["data"] = result
            _rate_cache["expires_at"] = time.time() + CACHE_TTL_SECONDS
            response.headers["Cache-Control"] = f"public, max-age={CACHE_TTL_SECONDS}"
            response.headers["X-Cache"] = "MISS"
            return result
        except (httpx.ConnectTimeout, httpx.ReadTimeout, httpx.PoolTimeout) as e:
            last_error = e
            logger.warning("NBRB request timed out (%s): %s", url, e)
        except httpx.ConnectError as e:
            last_error = e
            logger.warning("NBRB connection error (%s): %s", url, e)
        except httpx.HTTPStatusError as e:
            last_error = e
            logger.warning("NBRB HTTP error (%s): %s", url, e)
            break
        except (httpx.RequestError, ValueError, KeyError) as e:
            last_error = e
            logger.warning("NBRB unexpected error (%s): %s", url, e)
            break

    # Upstream failed; serve stale cache if we have one (graceful degradation).
    if _rate_cache["data"] is not None:
        response.headers["Cache-Control"] = "public, max-age=60"
        response.headers["X-Cache"] = "STALE"
        return _rate_cache["data"]

    if isinstance(last_error, (httpx.ConnectTimeout, httpx.ReadTimeout, httpx.PoolTimeout)):
        raise HTTPException(status_code=408, detail="Превышено время ожидания ответа от сервиса курсов валют")
    if isinstance(last_error, (httpx.ConnectError, httpx.RequestError)):
        raise HTTPException(status_code=424, detail="Сервис курсов валют недоступен")
    if isinstance(last_error, httpx.HTTPStatusError):
        status = last_error.response.status_code
        raise HTTPException(status_code=424, detail=f"Сервис курсов валют вернул ошибку {status}")
    raise HTTPException(status_code=424, detail="Не удалось получить курс USD")
