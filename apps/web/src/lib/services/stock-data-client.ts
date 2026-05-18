import type { StockMetrics, RevenueSegment, CompanySearchResult } from "@/lib/types";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

class DataServiceError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "DataServiceError";
  }
}

async function fetchJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${DATA_SERVICE_URL}${path}`);
  if (!res.ok) {
    throw new DataServiceError(res.status, await res.text());
  }
  return res.json() as Promise<T>;
}

export const stockDataClient = {
  async getMetrics(symbol: string): Promise<StockMetrics> {
    return fetchJSON<StockMetrics>(`/stock/${symbol}/metrics`);
  },

  async getRevenueBreakdown(symbol: string): Promise<RevenueSegment[]> {
    return fetchJSON<RevenueSegment[]>(`/stock/${symbol}/revenue-breakdown`);
  },

  async search(query: string): Promise<CompanySearchResult[]> {
    return fetchJSON<CompanySearchResult[]>(`/stock/search?q=${encodeURIComponent(query)}`);
  },

  async getBatchMetrics(symbols: string[]): Promise<Record<string, StockMetrics>> {
    return fetchJSON<Record<string, StockMetrics>>(
      `/stock/batch-metrics?symbols=${symbols.join(",")}`
    );
  },

  async healthCheck(): Promise<{ status: string; akshare_version: string }> {
    return fetchJSON("/health");
  },
};
