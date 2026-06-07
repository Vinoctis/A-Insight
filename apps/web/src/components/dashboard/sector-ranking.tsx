"use client";

import { useSectorRanking } from "@/hooks/use-market-data";
import { cn } from "@/lib/utils";

export function SectorRanking() {
  const { data, loading } = useSectorRanking();

  const sectorRanking = data;
  const maxPct = sectorRanking.length > 0 ? Math.max(...sectorRanking.map((s) => Math.abs(s.changePct))) : 1;

  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">
        热门板块涨幅
      </h2>
      {sectorRanking.length === 0 && !loading && (
        <p className="text-[11px] text-muted-foreground py-3">暂无数据</p>
      )}
      <div className="space-y-2">
        {sectorRanking.map((sector, i) => {
          const pct = sector.changePct ?? 0;
          const isPositive = pct > 0;
          const barWidth = maxPct > 0 ? (Math.abs(pct) / maxPct) * 100 : 0;

          return (
            <div key={`${sector.name}-${i}`} className="flex items-center gap-2">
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
                {(sector.changePct ?? 0).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
