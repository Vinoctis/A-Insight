"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X, Loader2, Search } from "lucide-react";
import { useWatchlist } from "@/hooks/use-watchlist";
import { StockChange } from "@/components/shared/stock-change";

export function SidebarWatchlist() {
  const { stocks, loading, addStock, removeStock } = useWatchlist();
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{ symbol: string; name: string; price: number; changePct: number }[]>([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showSearch]);

  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) setSearchResults(await res.json());
      } catch { /* ignore */ }
      finally { setSearching(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleAdd = async (symbol: string, name: string) => {
    await addStock(symbol, name);
    setQuery("");
    setSearchResults([]);
    setShowSearch(false);
  };

  const displayStocks = stocks;

  return (
    <aside className="w-[240px] shrink-0 border-r border-border bg-[#0c0e12] overflow-y-auto h-[calc(100vh-56px)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">自选列表</h2>
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="rounded p-1 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
        >
          {showSearch ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Inline Search */}
      {showSearch && (
        <div className="px-3 py-2 border-b border-border">
          <div className="flex items-center gap-1.5 rounded border border-border bg-secondary/50 px-2 py-1.5">
            <Search className="h-3 w-3 text-muted-foreground shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="输入代码或名称..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
            />
            {searching && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
          </div>
          {searchResults.length > 0 && (
            <div className="mt-1.5 max-h-48 overflow-y-auto space-y-0.5">
              {searchResults.slice(0, 10).map((r) => (
                <button
                  key={r.symbol}
                  onClick={() => handleAdd(r.symbol, r.name)}
                  className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-secondary/80 text-left transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="text-xs text-foreground">{r.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{r.symbol}</span>
                  </div>
                  <Plus className="h-3 w-3 text-primary shrink-0" />
                </button>
              ))}
            </div>
          )}
          {query && !searching && searchResults.length === 0 && (
            <p className="text-[10px] text-muted-foreground mt-1.5 px-1">未找到结果</p>
          )}
        </div>
      )}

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
                  {(stock.price ?? 0) > 0 ? stock.price.toFixed(2) : "-"}
                </span>
                <StockChange value={stock.changePct} className="text-[11px]" />
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeStock(stock.code);
                }}
                className="opacity-0 group-hover:opacity-100 rounded p-0.5 hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-all"
              >
                <X className="h-3 w-3" />
              </button>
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
