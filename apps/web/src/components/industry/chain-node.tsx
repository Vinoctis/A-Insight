"use client";

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import type { NodeProps, Node } from "@xyflow/react";
import { cn } from "@/lib/utils";
import { TIER_COLORS } from "@/lib/constants/theme";
import type { ChainSegment } from "@/lib/types";

type ChainNodeData = ChainSegment & { label: string; selected?: boolean; [key: string]: unknown };
type ChainNodeType = Node<ChainNodeData>;

function ChainNodeComponent({ data }: NodeProps<ChainNodeType>) {
  const tierColor = TIER_COLORS[data.tier];
  const bargainingLabel =
    data.bargainingPower.level === "high"
      ? "强"
      : data.bargainingPower.level === "medium"
        ? "中"
        : "弱";

  return (
    <div
      className={cn(
        "w-[200px] rounded-lg border p-3 transition-all",
        tierColor.bg,
        tierColor.border,
        data.selected
          ? "border-primary ring-1 ring-primary/30"
          : "hover:border-opacity-60"
      )}
    >
      {/* Selected badge */}
      {data.selected && (
        <div className="absolute -top-2.5 left-3 rounded bg-primary px-1.5 py-0.5 text-[9px] font-medium text-primary-foreground">
          当前分析
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className={cn("text-xs font-semibold", tierColor.text)}>
          {data.name}
        </span>
        <span className="rounded bg-secondary/80 px-1 py-0.5 text-[9px] text-muted-foreground">
          议价力 {bargainingLabel}
        </span>
      </div>

      {/* Description */}
      <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
        {data.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-muted-foreground">
          利润率{" "}
          <span className="font-mono text-foreground">
            {Math.round(data.profitMarginRange[0] * 100)}-
            {Math.round(data.profitMarginRange[1] * 100)}%
          </span>
        </span>
        <span className="text-muted-foreground">
          {data.companies.length}家企业
        </span>
      </div>

      {/* Company pills */}
      <div className="flex flex-wrap gap-1 mt-2">
        {data.companies.slice(0, 3).map((c) => (
          <span
            key={c.symbol}
            className="rounded bg-secondary px-1 py-0.5 text-[9px] text-muted-foreground"
          >
            {c.name}
          </span>
        ))}
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !border-0 !rounded-full"
        style={{ background: tierColor.hex }}
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !border-0 !rounded-full"
        style={{ background: tierColor.hex }}
      />
    </div>
  );
}

export const ChainNode = memo(ChainNodeComponent);
