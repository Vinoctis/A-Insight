"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TopNav } from "@/components/layout/top-nav";
import { StockChange } from "@/components/shared/stock-change";
import { useIndustryList } from "@/lib/hooks/use-industries";
import { Search, Clock, Loader2 } from "lucide-react";
import type { CompanySearchResult } from "@/lib/types";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [liveResults, setLiveResults] = useState<CompanySearchResult[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const { data: industries } = useIndustryList();

  // Live search via BFF (debounced)
  useEffect(() => {
    if (!query || query.trim().length === 0) {
      setLiveResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLiveLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setLiveResults(data);
        }
      } catch {
        // Keep current state
      } finally {
        setLiveLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Local chain filtering (instant, no API needed)
  const matchingChains = query
    ? (industries || []).filter(
        (t) =>
          t.name.includes(query) ||
          (t.nameEn || "").toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  // Get companies from API data for local matching
  const allCompanies = (industries || []).flatMap((item) =>
    item.chain.segments.flatMap((seg) =>
      seg.companies.map((c) => ({ ...c, chainId: item.id, chainName: item.name })),
    ),
  );

  const matchingCompanies = query
    ? allCompanies.filter(
        (c) =>
          c.name.includes(query) ||
          c.symbol.includes(query)
      )
    : [];

  const hasResults =
    matchingChains.length > 0 ||
    liveResults.length > 0 ||
    matchingCompanies.length > 0;

  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <main className="flex-1 overflow-y-auto p-6 max-w-3xl mx-auto w-full">
        {/* Search Input */}
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 mb-6">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            placeholder="搜索公司名称、股票代码、产业链..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
            autoFocus
          />
          {liveLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          )}
        </div>

        {/* No query state */}
        {!query && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xs font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                最近搜索
              </h2>
              <div className="flex flex-wrap gap-2">
                {["宁德时代", "锂电池", "比亚迪", "半导体"].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {query && !hasResults && !liveLoading && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            未找到 &ldquo;{query}&rdquo; 的相关结果
          </div>
        )}

        {/* Chain Results (local) */}
        {matchingChains.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xs font-semibold text-muted-foreground mb-2">
              产业链
            </h2>
            <div className="space-y-1">
              {matchingChains.map((item) => (
                <Link
                  key={item.id}
                  href={`/industries/${item.id}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 hover:border-primary/30 transition-colors"
                >
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      {item.name}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {item.nameEn}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {item.chain.segments.length}个环节
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Live Stock Search Results (from BFF) */}
        {liveResults.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xs font-semibold text-muted-foreground mb-2">
              A股搜索结果
            </h2>
            <div className="space-y-1">
              {liveResults.slice(0, 15).map((stock) => (
                <div
                  key={stock.symbol}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">
                      {stock.name}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {stock.symbol}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-foreground">
                      {(stock.price ?? 0).toFixed(2)}
                    </span>
                    <StockChange value={stock.changePct} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Company Results (local template search) */}
        {matchingCompanies.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xs font-semibold text-muted-foreground mb-2">
              产业链公司
            </h2>
            <div className="space-y-1">
              {matchingCompanies.slice(0, 10).map((company) => (
                <Link
                  key={`${company.chainId}-${company.symbol}`}
                  href={`/industries/${company.chainId}/companies/${company.symbol}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">
                      {company.name}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {company.symbol}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {company.chainName}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
