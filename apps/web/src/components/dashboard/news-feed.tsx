"use client";

import { newsFeed } from "@/data/mock";
import { cn } from "@/lib/utils";

export function NewsFeed() {
  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">实时快讯</h2>
      <div className="space-y-2">
        {newsFeed.map((news) => (
          <div
            key={news.id}
            className="flex flex-col gap-1 py-2 border-b border-border last:border-b-0"
          >
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                {news.time}
              </span>
              <span
                className={cn(
                  "text-[10px] rounded px-1 py-0.5 shrink-0",
                  news.impact === "positive" &&
                    "bg-red-500/10 text-red-400",
                  news.impact === "negative" &&
                    "bg-emerald-500/10 text-emerald-400",
                  news.impact === "neutral" &&
                    "bg-slate-500/10 text-slate-400"
                )}
              >
                {news.impact === "positive" && "↑利好"}
                {news.impact === "negative" && "↓利空"}
                {news.impact === "neutral" && "—中性"}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {news.sector}
              </span>
            </div>
            <p className="text-xs text-foreground/90 leading-relaxed line-clamp-2">
              {news.title}
            </p>
          </div>
        ))}
      </div>
      <button className="w-full mt-2 py-1.5 text-[11px] text-muted-foreground hover:text-foreground rounded border border-border hover:bg-secondary/50 transition-colors">
        查看更多 24h 快讯
      </button>
    </section>
  );
}
