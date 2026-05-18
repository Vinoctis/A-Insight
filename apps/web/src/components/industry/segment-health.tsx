"use client";

import { cn } from "@/lib/utils";
import type { ChainSegment, ProfitSegment } from "@/lib/types";
import { TREND_COLORS } from "@/lib/constants/theme";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface SegmentHealthProps {
  segment: ChainSegment;
  profitData?: ProfitSegment;
}

export function SegmentHealth({ segment, profitData }: SegmentHealthProps) {
  // Mock health indicators based on segment data
  const capacityUtil = Math.round(65 + segment.bargainingPower.score * 3);
  const capacityStatus =
    capacityUtil >= 80 ? "健康" : capacityUtil >= 60 ? "偏低" : "过剩";

  const inventoryCycle = (2 + segment.bargainingPower.score * 0.4).toFixed(1);

  const marginTrend = profitData?.trend || "stable";

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <h3 className="text-xs font-semibold text-foreground">环节健康度评估</h3>

      {/* Capacity Utilization */}
      <div>
        <div className="flex items-center justify-between text-[11px] mb-1">
          <span className="text-muted-foreground">产能利用率</span>
          <span className="font-mono text-foreground">
            {capacityUtil}%{" "}
            <span
              className={cn(
                "text-[10px]",
                capacityUtil >= 80
                  ? "text-[var(--up)]"
                  : capacityUtil >= 60
                    ? "text-amber-400"
                    : "text-[var(--down)]"
              )}
            >
              ({capacityStatus})
            </span>
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              capacityUtil >= 80
                ? "bg-[var(--up)]"
                : capacityUtil >= 60
                  ? "bg-amber-500"
                  : "bg-[var(--down)]"
            )}
            style={{ width: `${capacityUtil}%` }}
          />
        </div>
      </div>

      {/* Inventory Cycle */}
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground">库存周期</span>
        <span className="font-mono text-foreground">
          {inventoryCycle} 个月
        </span>
      </div>

      {/* Margin Trend */}
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground">毛利趋势</span>
        <span
          className={cn(
            "flex items-center gap-1 font-medium",
            TREND_COLORS[marginTrend]
          )}
        >
          {marginTrend === "expanding" && (
            <>
              <TrendingUp className="h-3 w-3" /> 扩张
            </>
          )}
          {marginTrend === "compressing" && (
            <>
              <TrendingDown className="h-3 w-3" /> 收缩
            </>
          )}
          {marginTrend === "stable" && (
            <>
              <Minus className="h-3 w-3" /> 稳定
            </>
          )}
        </span>
      </div>

      {/* Bargaining Power Factors */}
      <div>
        <span className="text-[11px] text-muted-foreground block mb-1.5">
          议价能力因素
        </span>
        <ul className="space-y-1">
          {segment.bargainingPower.factors.map((factor, i) => (
            <li
              key={i}
              className="text-[10px] text-muted-foreground flex items-start gap-1"
            >
              <span className="text-primary mt-0.5">•</span>
              {factor}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
