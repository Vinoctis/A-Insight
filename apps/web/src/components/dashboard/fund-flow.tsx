"use client";

import { fundFlow } from "@/data/mock";
import { cn } from "@/lib/utils";

export function FundFlow() {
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
