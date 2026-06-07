"use client";

import { TopNav } from "@/components/layout/top-nav";
import { ChainCard } from "@/components/dashboard/chain-card";
import { useIndustryList } from "@/lib/hooks/use-industries";
import { AddIndustryDialog } from "@/components/industry/add-industry-dialog";
import { Search, Loader2 } from "lucide-react";
import { useState } from "react";

export default function IndustriesPage() {
  const [search, setSearch] = useState("");
  const { data: industries, isLoading, error } = useIndustryList();

  const filtered = (industries || []).filter(
    (c) =>
      c.name.includes(search) ||
      (c.nameEn || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <main className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              产业链分析
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              追踪 {industries?.length ?? 0} 条产业链的景气度变化
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-1.5">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索产业链..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-40"
              />
            </div>
            <AddIndustryDialog />
          </div>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-12 text-red-400 text-sm">
            加载失败，请稍后重试
          </div>
        )}

        {/* Grid */}
        {!isLoading && !error && (
          <div className="grid grid-cols-3 gap-4">
            {filtered.map((item) => (
              <ChainCard key={item.id} chain={item.chain} />
            ))}
          </div>
        )}

        {!isLoading && !error && filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            未找到匹配的产业链
          </div>
        )}
      </main>
    </div>
  );
}
