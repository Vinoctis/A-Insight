"use client";

import { Plus, X, Loader2 } from "lucide-react";
import { useWatchlist } from "@/hooks/use-watchlist";
import { watchlistStocks as fallbackStocks } from "@/data/mock";
import { StockChange } from "@/components/shared/stock-change";

export function SidebarWatchlist() {
  const { stocks, loading, removeStock } = useWatchlist();

  // Use live data if available, fallback to mock for first paint
  const displayStocks = stocks.length > 0 ? stocks : (loading ? [] : fallbackStocks);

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
        {loading && stocks.length === 0 && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        )}
        {displayStocks.map((stock) => (
          <div
            key={stock.code}
            className="group flex items-center justify-between px-4 py-2.5 hover:bg-secondary/50 cursor-pointer transition-colors"
          >
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                {stock.name}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                {stock.code}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <div className="flex flex-col items-end">
                <span className="text-sm font-mono text-foreground">
                  {stock.price > 0 ? stock.price.toFixed(2) : "-"}
                </span>
                <StockChange value={stock.changePct} className="text-[11px]" />
              </div>
              {stocks.length > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeStock(stock.code);
                  }}
                  className="opacity-0 group-hover:opacity-100 rounded p-0.5 hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-all"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ))}
        {!loading && displayStocks.length === 0 && (
          <div className="px-4 py-8 text-center text-xs text-muted-foreground">
            暂无自选股，点击 + 添加
          </div>
        )}
      </div>
    </aside>
  );
}
