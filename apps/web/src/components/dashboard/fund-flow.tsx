"use client";

import { useMarketOverview } from "@/hooks/use-market-data";
import { fundFlow as fallbackData } from "@/data/mock";
import { cn } from "@/lib/utils";

export function FundFlow() {
  const { data } = useMarketOverview();

  // Use live fund flow data if available, fallback to mock
  const fundFlow = data?.fundFlow?.length ? data.fundFlow : fallbackData;

  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">大盘资金</h2>
      <div className="space-y-2">
        {fundFlow.map((item) => {
          const isPositive = item.value > 0;
          return (
            <div
              key={item.label}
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
