from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health_check():
    try:
        import akshare
        ak_version = akshare.__version__
    except ImportError:
        ak_version = "not installed"
    return {"status": "ok", "akshare_version": ak_version}
