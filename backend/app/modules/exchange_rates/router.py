from fastapi import APIRouter, HTTPException
import httpx
import traceback

router = APIRouter()

NBRB_API_URL = "https://api.nbrb.by/exrates/rates/USD?parammode=2"


@router.get("/usd-rate")
async def get_usd_rate():
    """Get current USD to BYN exchange rate from National Bank of Belarus"""
    try:
        async with httpx.AsyncClient(timeout=10.0, verify=False) as client:
            response = await client.get(NBRB_API_URL)
            response.raise_for_status()
            data = response.json()
            return {
                "rate": data["Cur_OfficialRate"],
                "scale": data["Cur_Scale"],
                "date": data["Date"],
                "currency": data.get("Cur_Abbreviation", "USD")
            }
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to fetch USD rate: {type(e).__name__}: {str(e)}")
