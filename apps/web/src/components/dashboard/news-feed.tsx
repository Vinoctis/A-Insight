"use client";

import { Rss } from "lucide-react";

export function NewsFeed() {
  return (
    <section>
      <h2 className="text-xs font-semibold text-foreground mb-2">实时快讯</h2>
      <div className="flex flex-col items-center justify-center py-6 text-muted-foreground">
        <Rss className="h-5 w-5 mb-2 opacity-40" />
        <p className="text-[11px]">暂无快讯</p>
        <p className="text-[10px] mt-1 opacity-60">接入数据源后自动显示</p>
      </div>
    </section>
  );
}
