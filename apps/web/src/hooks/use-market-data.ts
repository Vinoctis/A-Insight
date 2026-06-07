import { useState, useEffect } from "react";

interface MarketIndex {
  name: string;
  value: number;
  changePct: number;
  sparkline: number[];
}

interface SectorRank {
  rank: number;
  name: string;
  changePct: number;
}

interface FundFlowItem {
  label: string;
  value: number;
  unit: string;
}

interface MarketOverviewData {
  indices: MarketIndex[];
  fundFlow: FundFlowItem[];
}

/**
 * Fetches market overview data (indices + fund flow) from BFF.
 * Falls back to empty arrays on failure — UI shows skeleton.
 */
export function useMarketOverview() {
  const [data, setData] = useState<MarketOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const res = await fetch("/api/market/overview");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Fetch failed");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    // Refresh every 60 seconds
    const interval = setInterval(fetchData, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { data, loading, error };
}

/**
 * Fetches sector ranking from BFF.
 */
export function useSectorRanking() {
  const [data, setData] = useState<SectorRank[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const res = await fetch("/api/market/sectors");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch {
        // Keep previous data or empty
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { data, loading };
}
