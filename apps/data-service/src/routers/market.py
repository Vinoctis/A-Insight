from fastapi import APIRouter

from ..services.akshare_client import AKShareClient

router = APIRouter()
client = AKShareClient()


@router.get("/indices")
async def get_market_indices():
    """Return major A-share market indices with recent trend data."""
    return client.get_market_indices()


@router.get("/sectors")
async def get_sector_ranking():
    """Return top industry sectors ranked by daily change."""
    return client.get_sector_ranking()


@router.get("/fund-flow")
async def get_fund_flow():
    """Return northbound fund flow and main capital flow summary."""
    return client.get_fund_flow()
