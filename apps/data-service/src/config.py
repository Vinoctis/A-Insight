from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    cache_ttl_market_hours: int = 900
    cache_ttl_off_hours: int = 14400
    cache_ttl_profile: int = 86400
    cache_ttl_revenue: int = 604800

    class Config:
        env_prefix = "DATA_SERVICE_"


settings = Settings()
