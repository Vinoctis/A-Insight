export interface CompanyDetail {
  symbol: string;
  name: string;
  exchange: "SH" | "SZ" | "BJ";
  sector: string;
  industry: string;
  listDate: string;
  description: string;
  metrics: StockMetrics;
  revenueBreakdown: RevenueSegment[];
}

export interface StockMetrics {
  symbol: string;
  name: string;
  price: number;
  marketCap: number;
  peRatioTTM: number;
  pbRatio: number;
  changePct: number;
  volume: number;
  turnoverRate: number;
  high52w?: number | null;
  low52w?: number | null;
  fetchedAt: string;
}

export interface RevenueSegment {
  name: string;
  revenue: number;
  proportion: number;
  grossMargin?: number | null;
}

export interface CompanySearchResult {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
}
