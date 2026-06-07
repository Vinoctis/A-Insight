"use client";

import { Bell } from "lucide-react";

export function WatchlistEvents() {
  return (
    <section>
      <h2 className="text-sm font-semibold text-foreground mb-3">
        自选动态与事件提醒
      </h2>
      <div className="rounded-lg border border-border bg-card p-6 flex flex-col items-center justify-center text-muted-foreground">
        <Bell className="h-5 w-5 mb-2 opacity-40" />
        <p className="text-xs">暂无事件提醒</p>
        <p className="text-[10px] mt-1 opacity-60">添加自选后将显示相关动态</p>
      </div>
    </section>
  );
}
