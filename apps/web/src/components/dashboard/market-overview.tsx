"use client";

import { useMarketOverview } from "@/hooks/use-market-data";
import { MiniSparkline } from "@/components/shared/mini-sparkline";
import { StockChange } from "@/components/shared/stock-change";
import { ArrowUpRight, Loader2 } from "lucide-react";

export function MarketOverview() {
  const { data, loading } = useMarketOverview();

  const indices = data?.indices ?? [];

  if (loading && indices.length === 0) {
    return (
      <div className="grid grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-lg border border-border bg-card p-3 flex flex-col gap-2">
            <span className="h-3 w-16 bg-muted animate-pulse rounded" />
            <span className="h-6 w-20 bg-muted animate-pulse rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!loading && indices.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-center text-xs text-muted-foreground">
        市场数据暂不可用，请启动 data-service
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-3">
      {indices.map((index, i) => {
        const isNorthbound = index.name === "北向资金";
        const isPositive = index.changePct > 0;

        return (
          <div
            key={`${index.name}-${i}`}
            className="rounded-lg border border-border bg-card p-3 flex flex-col gap-2"
          >
            <span className="text-xs text-muted-foreground">{index.name}</span>
            <div className="flex items-end justify-between">
              <div className="flex flex-col">
                {loading ? (
                  <span className="h-6 w-20 bg-muted animate-pulse rounded" />
                ) : (
                  <span className="text-lg font-semibold font-mono text-foreground">
                    {isNorthbound
                      ? `${(index.value ?? 0) > 0 ? "+" : ""}${index.value ?? 0}`
                      : (index.value ?? 0).toLocaleString()}
                  </span>
                )}
                {isNorthbound ? (
                  <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                    <ArrowUpRight className="h-3 w-3 text-[var(--up)]" />
                    <span className="text-[var(--up)]">净流入</span>
                    亿
                  </span>
                ) : (
                  <StockChange
                    value={index.changePct}
                    className="text-xs"
                  />
                )}
              </div>
              <MiniSparkline
                data={index.sparkline ?? []}
                positive={isPositive}
                width={64}
                height={28}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
