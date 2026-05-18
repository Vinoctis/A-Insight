"use client";

import { TopNav } from "@/components/layout/top-nav";
import { SidebarWatchlist } from "@/components/layout/sidebar-watchlist";
import { MarketOverview } from "@/components/dashboard/market-overview";
import { HotChains } from "@/components/dashboard/hot-chains";
import { WatchlistEvents } from "@/components/dashboard/watchlist-events";
import { NewsFeed } from "@/components/dashboard/news-feed";
import { SectorRanking } from "@/components/dashboard/sector-ranking";
import { FundFlow } from "@/components/dashboard/fund-flow";

export default function HomePage() {
  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <SidebarWatchlist />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          <MarketOverview />
          <HotChains />
          <WatchlistEvents />
        </main>

        {/* Right Panel */}
        <aside className="w-[300px] shrink-0 border-l border-border bg-[#0c0e12] overflow-y-auto h-[calc(100vh-56px)] p-4 space-y-5">
          <NewsFeed />
          <SectorRanking />
          <FundFlow />
        </aside>
      </div>
    </div>
  );
}
