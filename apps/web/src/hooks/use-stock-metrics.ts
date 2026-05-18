import { useState, useEffect } from "react";
import type { StockMetrics } from "@/lib/types";

/**
 * Fetches stock metrics from BFF for a given symbol.
 * Returns null while loading or if the stock is not found.
 */
export function useStockMetrics(symbol: string | null) {
  const [metrics, setMetrics] = useState<StockMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!symbol) {
      setMetrics(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function fetchMetrics() {
      try {
        const res = await fetch(`/api/stocks/${symbol}/metrics`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        if (!cancelled) {
          setMetrics(data);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Fetch failed");
          setMetrics(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchMetrics();
    return () => {
      cancelled = true;
    };
  }, [symbol]);

  return { metrics, loading, error };
}

/**
 * Fetches batch metrics for multiple symbols at once.
 */
export function useBatchMetrics(symbols: string[]) {
  const [metricsMap, setMetricsMap] = useState<Record<string, StockMetrics>>(
    {},
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (symbols.length === 0) {
      setMetricsMap({});
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function fetchBatch() {
      try {
        const res = await fetch(
          `/api/stocks/batch-metrics?symbols=${symbols.join(",")}`,
        );
        if (res.ok) {
          const data = await res.json();
          if (!cancelled) setMetricsMap(data);
        }
      } catch {
        // Keep previous state
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchBatch();
    return () => {
      cancelled = true;
    };
  }, [symbols.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  return { metricsMap, loading };
}
