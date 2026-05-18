export interface IndustryChain {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  segments: ChainSegment[];
  edges: ChainEdge[];
  keyVariables: KeyVariable[];
  profitDistribution: ProfitSegment[];
  metadata: ChainMetadata;
}

export interface ChainMetadata {
  version: number;
  source: "template" | "ai" | "user";
  lastUpdated: string;
}

export interface ChainSegment {
  id: string;
  name: string;
  tier: "upstream" | "midstream" | "downstream";
  subTier?: string;
  description: string;
  bargainingPower: BargainingPower;
  profitMarginRange: [number, number];
  companies: CompanyRef[];
  position: { x: number; y: number };
}

export interface BargainingPower {
  level: "high" | "medium" | "low";
  score: number;
  factors: string[];
}

export interface CompanyRef {
  symbol: string;
  name: string;
  role: string;
  marketShare?: number;
  listed: boolean;
  parentSymbol?: string;
}

export interface ChainEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type: "supply" | "partnership" | "integration";
}

export interface KeyVariable {
  id: string;
  name: string;
  description: string;
  unit: string;
  dataSourceKey?: string;
  impactDescription: string;
  direction: "positive" | "negative" | "neutral";
}

export interface ProfitSegment {
  segmentId: string;
  segmentName: string;
  tier: string;
  profitShare: number;
  grossMargin: number;
  trend: "expanding" | "stable" | "compressing";
}
