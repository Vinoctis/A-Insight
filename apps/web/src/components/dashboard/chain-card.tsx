"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { TIER_COLORS, TREND_COLORS } from "@/lib/constants/theme";
import type { IndustryChain } from "@/lib/types";

interface ChainCardProps {
  chain: IndustryChain;
}

const trendLabels: Record<string, string> = {
  expanding: "景气上升",
  stable: "高位震荡",
  compressing: "触底反弹",
};

export function ChainCard({ chain }: ChainCardProps) {
  // Calculate overall prosperity index from profit distribution
  const expandingCount = chain.profitDistribution.filter(
    (p) => p.trend === "expanding"
  ).length;
  const prosperityIndex = Math.round(
    (expandingCount / chain.profitDistribution.length) * 100 + 40
  );

  // Determine overall trend
  const overallTrend =
    expandingCount >= 2
      ? "expanding"
      : expandingCount >= 1
        ? "stable"
        : "compressing";

  // Top 3 companies across all segments
  const topCompanies = chain.segments
    .flatMap((s) => s.companies)
    .slice(0, 3);

  // Deterministic mock volume and flow based on chain data
  const mockVolume = (chain.segments.length * 110 + chain.id.length * 15).toFixed(
    1
  );
  const mockFlow = (
    chain.segments.reduce((acc, s) => acc + s.companies.length, 0) * 3.2 - 20
  ).toFixed(1);
  const flowPositive = Number(mockFlow) > 0;

  return (
    <Link
      href={`/industries/${chain.id}`}
      className="block rounded-lg border border-border bg-card p-4 hover:border-primary/40 transition-colors group"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            {chain.name}
          </span>
        </div>
        <span
          className={cn(
            "rounded px-1.5 py-0.5 text-[10px] font-medium",
            overallTrend === "expanding" &&
              "bg-red-500/10 text-red-400",
            overallTrend === "stable" &&
              "bg-amber-500/10 text-amber-400",
            overallTrend === "compressing" &&
              "bg-emerald-500/10 text-emerald-400"
          )}
        >
          {trendLabels[overallTrend]}
        </span>
      </div>

      {/* Prosperity Index */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-muted-foreground">产业链综合景气指数</span>
          <span className="font-mono font-medium text-foreground">
            {prosperityIndex}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${prosperityIndex}%` }}
          />
        </div>
      </div>

      {/* Tier Status Bar */}
      <div className="flex h-2 rounded-full overflow-hidden mb-3 gap-0.5">
        {chain.profitDistribution.map((p) => (
          <div
            key={p.segmentId}
            className={cn(
              "h-full",
              p.tier === "upstream" && "bg-blue-500/60",
              p.tier === "midstream" && "bg-purple-500/60",
              p.tier === "downstream" && "bg-amber-500/60"
            )}
            style={{ width: `${p.profitShare * 100}%` }}
          />
        ))}
      </div>

      {/* Top Companies */}
      <div className="flex flex-wrap gap-1 mb-3">
        {topCompanies.map((c, i) => (
          <span
            key={`${c.symbol}-${i}`}
            className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground"
          >
            {c.name}
          </span>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-2 border-t border-border">
        <span>
          板块成交额{" "}
          <span className="font-mono text-foreground">{mockVolume}亿</span>
        </span>
        <span>
          主力净流入{" "}
          <span
            className={cn(
              "font-mono",
              flowPositive ? "text-[var(--up)]" : "text-[var(--down)]"
            )}
          >
            {flowPositive ? "+" : ""}
            {mockFlow}亿
          </span>
        </span>
      </div>
    </Link>
  );
}
