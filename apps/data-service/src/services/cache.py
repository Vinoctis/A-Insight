from datetime import datetime
from functools import wraps

from cachetools import TTLCache

from ..config import settings

_metrics_cache = TTLCache(maxsize=500, ttl=settings.cache_ttl_market_hours)
_profile_cache = TTLCache(maxsize=500, ttl=settings.cache_ttl_profile)
_revenue_cache = TTLCache(maxsize=200, ttl=settings.cache_ttl_revenue)


def _is_market_hours() -> bool:
    now = datetime.now()
    weekday = now.weekday()
    if weekday >= 5:
        return False
    hour = now.hour
    return 9 <= hour < 15


def cached_metrics(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        key = str(args) + str(sorted(kwargs.items()))
        try:
            return _metrics_cache[key]
        except KeyError:
            result = func(*args, **kwargs)
            if result is not None:
                if _is_market_hours():
                    _metrics_cache[key] = result
                else:
                    _metrics_cache[key] = result
            return result
    return wrapper


def cached_profile(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        key = str(args) + str(sorted(kwargs.items()))
        try:
            return _profile_cache[key]
        except KeyError:
            result = func(*args, **kwargs)
            if result is not None:
                _profile_cache[key] = result
            return result
    return wrapper


def cached_revenue(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        key = str(args) + str(sorted(kwargs.items()))
        try:
            return _revenue_cache[key]
        except KeyError:
            result = func(*args, **kwargs)
            if result is not None:
                _revenue_cache[key] = result
            return result
    return wrapper
