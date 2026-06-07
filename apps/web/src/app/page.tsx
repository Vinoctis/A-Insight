"use client";

import { useState } from "react";
import { TopNav } from "@/components/layout/top-nav";
import { SidebarWatchlist } from "@/components/layout/sidebar-watchlist";
import { MarketOverview } from "@/components/dashboard/market-overview";
import { HotChains } from "@/components/dashboard/hot-chains";
import { WatchlistEvents } from "@/components/dashboard/watchlist-events";
import { NewsFeed } from "@/components/dashboard/news-feed";
import { SectorRanking } from "@/components/dashboard/sector-ranking";
import { FundFlow } from "@/components/dashboard/fund-flow";
import { PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen } from "lucide-react";

export default function HomePage() {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        {leftOpen && <SidebarWatchlist />}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 space-y-4 relative">
          {/* Panel toggle buttons */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setLeftOpen(!leftOpen)}
              className="rounded p-1.5 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              title={leftOpen ? "收起自选列表" : "展开自选列表"}
            >
              {leftOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setRightOpen(!rightOpen)}
              className="rounded p-1.5 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              title={rightOpen ? "收起右侧面板" : "展开右侧面板"}
            >
              {rightOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
            </button>
          </div>

          <MarketOverview />
          <HotChains />
          <WatchlistEvents />
        </main>

        {/* Right Panel */}
        {rightOpen && (
          <aside className="w-[300px] shrink-0 border-l border-border bg-[#0c0e12] overflow-y-auto h-[calc(100vh-56px)] p-4 space-y-5">
            <NewsFeed />
            <SectorRanking />
            <FundFlow />
          </aside>
        )}
      </div>
    </div>
  );
}
