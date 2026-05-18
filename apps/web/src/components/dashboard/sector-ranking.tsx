"use client";

import { useSectorRanking } from "@/hooks/use-market-data";
import { sectorRanking as fallbackData } from "@/data/mock";
import { cn } from "@/lib/utils";

export function SectorRanking() {
  const { data, loading } = useSectorRanking();

  // Use live data if available, fallback to mock for seamless first paint
  const sectorRanking = data.length > 0 ? data : fallbackData;
  const maxPct = Math.max(...sectorRanking.map((s) => Math.abs(s.changePct)));

  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">
        热门板块涨幅
      </h2>
      <div className="space-y-2">
        {sectorRanking.map((sector) => {
          const isPositive = sector.changePct > 0;
          const barWidth = (Math.abs(sector.changePct) / maxPct) * 100;

          return (
            <div key={sector.rank} className="flex items-center gap-2">
              <span
                className={cn(
                  "w-4 text-[10px] font-mono font-bold",
                  sector.rank <= 3 ? "text-primary" : "text-muted-foreground"
                )}
              >
                {sector.rank}
              </span>
              <span className="text-xs text-foreground w-16 truncate">
                {sector.name}
              </span>
              <div className="flex-1 h-3 rounded-sm bg-secondary/50 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-sm transition-all",
                    isPositive ? "bg-[var(--up)]/30" : "bg-[var(--down)]/30"
                  )}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-[11px] font-mono w-12 text-right",
                  isPositive ? "text-[var(--up)]" : "text-[var(--down)]"
                )}
              >
                {isPositive ? "+" : ""}
                {sector.changePct.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
