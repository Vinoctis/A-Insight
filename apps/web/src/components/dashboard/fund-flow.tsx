"use client";

import { useMarketOverview } from "@/hooks/use-market-data";
import { cn } from "@/lib/utils";

export function FundFlow() {
  const { data } = useMarketOverview();

  const fundFlow = data?.fundFlow ?? [];

  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">大盘资金</h2>
      {fundFlow.length === 0 && (
        <p className="text-[11px] text-muted-foreground py-3">暂无数据</p>
      )}
      <div className="space-y-2">
        {fundFlow.map((item, i) => {
          const isPositive = (item.value ?? 0) > 0;
          return (
            <div
              key={`${item.label}-${i}`}
              className="flex items-center justify-between py-1.5"
            >
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
              <span
                className={cn(
                  "text-sm font-mono font-medium",
                  isPositive ? "text-[var(--up)]" : "text-[var(--down)]"
                )}
              >
                {isPositive ? "+" : ""}
                {item.value}
                {item.unit}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
