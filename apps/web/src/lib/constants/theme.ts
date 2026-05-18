export const TIER_COLORS = {
  upstream: {
    bg: "bg-blue-950/30",
    border: "border-blue-500/30",
    text: "text-blue-400",
    hex: "#60a5fa",
  },
  midstream: {
    bg: "bg-purple-950/30",
    border: "border-purple-500/30",
    text: "text-purple-400",
    hex: "#c084fc",
  },
  downstream: {
    bg: "bg-amber-950/30",
    border: "border-amber-500/30",
    text: "text-amber-400",
    hex: "#fbbf24",
  },
} as const;

export const TREND_COLORS = {
  expanding: "text-red-400",
  stable: "text-slate-400",
  compressing: "text-emerald-400",
} as const;

export const METRIC_COLORS = {
  positive: "text-red-400",
  negative: "text-emerald-400",
  neutral: "text-slate-400",
} as const;
