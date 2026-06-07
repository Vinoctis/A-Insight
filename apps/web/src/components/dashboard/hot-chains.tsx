"use client";

import Link from "next/link";
import { ChainCard } from "./chain-card";
import { useIndustryList } from "@/lib/hooks/use-industries";
import { ChevronRight, Loader2 } from "lucide-react";

export function HotChains() {
  const { data: industries, isLoading } = useIndustryList();

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-foreground">
          热门产业链景气度
        </h2>
        <Link
          href="/industries"
          className="flex items-center gap-0.5 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          查看全部
          <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {(industries || []).map((item) => (
            <ChainCard key={item.id} chain={item.chain} />
          ))}
        </div>
      )}
    </section>
  );
}
