"use client";

import { cn } from "@/lib/utils";
import { StockChange } from "@/components/shared/stock-change";
import type { ChainSegment } from "@/lib/types";

interface SegmentDetailProps {
  segment: ChainSegment;
}

export function SegmentDetail({ segment }: SegmentDetailProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">
          {segment.name} - 核心标的
        </h3>
        <div className="flex gap-2">
          <button className="rounded border border-border px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            对比分析
          </button>
          <button className="rounded border border-border px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            导出数据
          </button>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded bg-secondary/50 p-2">
          <span className="text-[10px] text-muted-foreground">利润率范围</span>
          <div className="text-sm font-mono font-medium text-foreground">
            {Math.round(segment.profitMarginRange[0] * 100)}% -{" "}
            {Math.round(segment.profitMarginRange[1] * 100)}%
          </div>
        </div>
        <div className="rounded bg-secondary/50 p-2">
          <span className="text-[10px] text-muted-foreground">企业数量</span>
          <div className="text-sm font-mono font-medium text-foreground">
            {segment.companies.length}家
          </div>
        </div>
        <div className="rounded bg-secondary/50 p-2">
          <span className="text-[10px] text-muted-foreground">议价能力</span>
          <div className="text-sm font-medium text-foreground">
            {segment.bargainingPower.level === "high" && "强"}
            {segment.bargainingPower.level === "medium" && "中"}
            {segment.bargainingPower.level === "low" && "弱"}
            <span className="text-muted-foreground text-xs ml-1">
              ({segment.bargainingPower.score}/10)
            </span>
          </div>
        </div>
      </div>

      {/* Company Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="pb-2 text-muted-foreground font-medium">代码</th>
              <th className="pb-2 text-muted-foreground font-medium">名称</th>
              <th className="pb-2 text-muted-foreground font-medium">角色</th>
              <th className="pb-2 text-muted-foreground font-medium text-right">
                市场份额
              </th>
              <th className="pb-2 text-muted-foreground font-medium text-right">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            {segment.companies.map((company) => (
              <tr
                key={company.symbol}
                className="border-b border-border/50 last:border-b-0 hover:bg-secondary/30"
              >
                <td className="py-2.5 font-mono text-muted-foreground">
                  {company.symbol}
                </td>
                <td className="py-2.5 font-medium text-foreground">
                  {company.name}
                </td>
                <td className="py-2.5 text-muted-foreground">{company.role}</td>
                <td className="py-2.5 text-right font-mono">
                  {company.marketShare
                    ? `${(company.marketShare * 100).toFixed(1)}%`
                    : "-"}
                </td>
                <td className="py-2.5 text-right">
                  <button className="text-primary hover:text-primary/80 text-[11px]">
                    查看详情
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
