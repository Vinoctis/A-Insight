"use client";

import { cn } from "@/lib/utils";

interface ImpactBadgeProps {
  level: "high" | "medium" | "low";
  className?: string;
}

const config = {
  high: {
    label: "高",
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/20",
  },
  medium: {
    label: "中",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
  },
  low: {
    label: "低",
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
  },
};

export function ImpactBadge({ level, className }: ImpactBadgeProps) {
  const c = config[level];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium border",
        c.bg,
        c.text,
        c.border,
        className
      )}
    >
      {c.label}
    </span>
  );
}
