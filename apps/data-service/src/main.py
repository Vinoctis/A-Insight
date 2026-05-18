from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import health, stock, market

app = FastAPI(title="Invest Advisor Data Service", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(stock.router, prefix="/stock", tags=["stock"])
app.include_router(market.router, prefix="/market", tags=["market"])
