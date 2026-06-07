import { useState, useEffect, useCallback } from "react";

interface WatchlistStock {
  name: string;
  code: string;
  price: number;
  changePct: number;
}

/**
 * Manages watchlist state with BFF persistence.
 * Provides add/remove mutations and auto-refresh.
 */
export function useWatchlist() {
  const [stocks, setStocks] = useState<WatchlistStock[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = useCallback(async () => {
    try {
      const res = await fetch("/api/watchlist");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setStocks(data);
    } catch {
      // Keep current state on failure
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWatchlist();
    // Refresh prices every 30 seconds
    const interval = setInterval(fetchWatchlist, 30_000);
    return () => clearInterval(interval);
  }, [fetchWatchlist]);

  const addStock = useCallback(
    async (symbol: string, name: string) => {
      try {
        const res = await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symbol, name }),
        });
        if (res.ok) {
          await fetchWatchlist();
        }
        return res.ok;
      } catch {
        return false;
      }
    },
    [fetchWatchlist],
  );

  const removeStock = useCallback(
    async (symbol: string) => {
      try {
        const res = await fetch(`/api/watchlist?symbol=${symbol}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setStocks((prev) => prev.filter((s) => s.code !== symbol));
        }
        return res.ok;
      } catch {
        return false;
      }
    },
    [],
  );

  return { stocks, loading, addStock, removeStock, refresh: fetchWatchlist };
}
