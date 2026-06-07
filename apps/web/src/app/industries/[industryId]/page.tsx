"use client";

import { useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { TopNav } from "@/components/layout/top-nav";
import { ChainSelector } from "@/components/industry/chain-selector";
import { ChainGraph } from "@/components/industry/chain-graph";
import { ProfitBar } from "@/components/industry/profit-bar";
import { SegmentDetail } from "@/components/industry/segment-detail";
import { SegmentHealth } from "@/components/industry/segment-health";
import { useIndustryDetail } from "@/lib/hooks/use-industries";
import type { ChainSegment } from "@/lib/types";
import { ChevronRight, Search, Loader2 } from "lucide-react";

export default function IndustryDetailPage() {
  const params = useParams();
  const industryId = params.industryId as string;
  const { data, isLoading, error } = useIndustryDetail(industryId);
  const chain = data?.chain ?? null;

  const [selectedSegment, setSelectedSegment] = useState<ChainSegment | null>(
    null,
  );

  const handleNodeClick = useCallback((segment: ChainSegment) => {
    setSelectedSegment(segment);
  }, []);

  const handleProfitSegmentClick = useCallback(
    (segmentId: string) => {
      if (!chain) return;
      const seg = chain.segments.find((s) => s.id === segmentId);
      if (seg) setSelectedSegment(seg);
    },
    [chain],
  );

  if (isLoading) {
    return (
      <div className="flex flex-col h-screen">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (error || !chain) {
    return (
      <div className="flex flex-col h-screen">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">未找到该产业链</p>
            <Link
              href="/industries"
              className="text-primary text-sm mt-2 inline-block"
            >
              返回产业链列表
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeSegment = selectedSegment || chain.segments[0];
  const profitData = chain.profitDistribution.find(
    (p) => p.segmentId === activeSegment.id,
  );

  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              首页
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              href="/industries"
              className="hover:text-foreground transition-colors"
            >
              产业链分析
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{chain.name}</span>
          </div>

          {/* Chain Selector + Search */}
          <div className="flex items-center justify-between">
            <ChainSelector activeId={industryId} />
            <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-1.5">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder={`在${chain.name}产业链中搜索...`}
                className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none w-48"
              />
            </div>
          </div>

          {/* Chain Flow Diagram */}
          <ChainGraph
            chain={chain}
            selectedSegmentId={activeSegment.id}
            onNodeClick={handleNodeClick}
          />

          {/* Profit Distribution Bar */}
          <ProfitBar
            distribution={chain.profitDistribution}
            onSegmentClick={handleProfitSegmentClick}
            selectedSegmentId={activeSegment.id}
          />

          {/* Detail Panel + Health Side */}
          <div className="grid grid-cols-[1fr_300px] gap-4">
            <SegmentDetail segment={activeSegment} />
            <SegmentHealth segment={activeSegment} profitData={profitData} />
          </div>
        </div>
      </main>
    </div>
  );
}
