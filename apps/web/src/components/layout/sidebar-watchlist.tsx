"use client";

import { Plus } from "lucide-react";
import { watchlistStocks } from "@/data/mock";
import { StockChange } from "@/components/shared/stock-change";

export function SidebarWatchlist() {
  return (
    <aside className="w-[240px] shrink-0 border-r border-border bg-[#0c0e12] overflow-y-auto h-[calc(100vh-56px)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">自选列表</h2>
        <button className="rounded p-1 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Stock List */}
      <div className="py-1">
        {watchlistStocks.map((stock) => (
          <div
            key={stock.code}
            className="flex items-center justify-between px-4 py-2.5 hover:bg-secondary/50 cursor-pointer transition-colors"
          >
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                {stock.name}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                {stock.code}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-sm font-mono text-foreground">
                {stock.price.toFixed(2)}
              </span>
              <StockChange value={stock.changePct} className="text-[11px]" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
