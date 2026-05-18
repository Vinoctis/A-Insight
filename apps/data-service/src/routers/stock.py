from fastapi import APIRouter, HTTPException, Query

from ..services.akshare_client import AKShareClient

router = APIRouter()
client = AKShareClient()


@router.get("/search")
async def search_stock(q: str = Query(..., min_length=1)):
    results = client.search(q)
    return results


@router.get("/{symbol}/metrics")
async def get_stock_metrics(symbol: str):
    metrics = client.get_metrics(symbol)
    if not metrics:
        raise HTTPException(status_code=404, detail=f"Stock {symbol} not found")
    return metrics


@router.get("/{symbol}/revenue-breakdown")
async def get_revenue_breakdown(symbol: str):
    breakdown = client.get_revenue_breakdown(symbol)
    if not breakdown:
        raise HTTPException(status_code=404, detail=f"Revenue data for {symbol} not found")
    return breakdown


@router.get("/batch-metrics")
async def get_batch_metrics(symbols: str = Query(..., description="Comma-separated stock symbols")):
    symbol_list = [s.strip() for s in symbols.split(",") if s.strip()]
    results = {}
    for sym in symbol_list[:20]:
        metrics = client.get_metrics(sym)
        if metrics:
            results[sym] = metrics
    return results
