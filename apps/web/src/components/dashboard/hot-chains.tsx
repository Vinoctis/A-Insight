"use client";

import Link from "next/link";
import { ChainCard } from "./chain-card";
import { templates } from "@/data/templates";
import { ChevronRight } from "lucide-react";

export function HotChains() {
  const chains = Object.values(templates);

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
      <div className="grid grid-cols-3 gap-3">
        {chains.map((chain) => (
          <ChainCard key={chain.id} chain={chain} />
        ))}
      </div>
    </section>
  );
}
