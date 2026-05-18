"use client";

import { watchlistEvents } from "@/data/mock";
import { ImpactBadge } from "@/components/shared/impact-badge";

export function WatchlistEvents() {
  return (
    <section>
      <h2 className="text-sm font-semibold text-foreground mb-3">
        自选动态与事件提醒
      </h2>
      <div className="space-y-3">
        {watchlistEvents.map((event) => (
          <div
            key={event.id}
            className="rounded-lg border border-border bg-card p-3"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <ImpactBadge level={event.impact} />
              <span className="text-sm font-medium text-foreground flex-1 truncate">
                {event.title}
              </span>
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground shrink-0">
                {event.sector}
              </span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-1.5">
              {event.description}
            </p>
            <span className="text-[10px] text-muted-foreground">
              {event.time}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
