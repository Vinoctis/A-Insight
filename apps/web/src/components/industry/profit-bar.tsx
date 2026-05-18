"use client";

import { cn } from "@/lib/utils";
import type { ProfitSegment } from "@/lib/types";

interface ProfitBarProps {
  distribution: ProfitSegment[];
  onSegmentClick?: (segmentId: string) => void;
  selectedSegmentId?: string;
}

const tierColors: Record<string, string> = {
  upstream: "bg-blue-500",
  midstream: "bg-purple-500",
  downstream: "bg-amber-500",
};

export function ProfitBar({
  distribution,
  onSegmentClick,
  selectedSegmentId,
}: ProfitBarProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="text-xs font-semibold text-foreground mb-3">
        全产业链利润分布预估
      </h3>

      {/* Stacked Bar */}
      <div className="flex h-8 rounded-md overflow-hidden gap-0.5 mb-2">
        {distribution.map((seg) => (
          <button
            key={seg.segmentId}
            onClick={() => onSegmentClick?.(seg.segmentId)}
            className={cn(
              "h-full flex items-center justify-center text-[10px] font-mono font-medium text-white/90 transition-all hover:opacity-80",
              tierColors[seg.tier] || "bg-slate-500",
              selectedSegmentId === seg.segmentId && "ring-2 ring-primary ring-offset-1 ring-offset-card"
            )}
            style={{ width: `${seg.profitShare * 100}%` }}
          >
            {seg.profitShare >= 0.1 && `${Math.round(seg.profitShare * 100)}%`}
          </button>
        ))}
      </div>

      {/* Labels */}
      <div className="flex gap-0.5">
        {distribution.map((seg) => (
          <div
            key={seg.segmentId}
            className="text-center text-[10px] text-muted-foreground"
            style={{ width: `${seg.profitShare * 100}%` }}
          >
            {seg.segmentName}
          </div>
        ))}
      </div>
    </div>
  );
}
