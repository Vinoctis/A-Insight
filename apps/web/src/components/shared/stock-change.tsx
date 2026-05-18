"use client";

import { cn } from "@/lib/utils";

interface StockChangeProps {
  value: number;
  className?: string;
  showSign?: boolean;
  suffix?: string;
}

/**
 * Renders a percentage change with A-share color convention:
 * RED = up/positive (涨), GREEN = down/negative (跌)
 */
export function StockChange({
  value,
  className,
  showSign = true,
  suffix = "%",
}: StockChangeProps) {
  const isPositive = value > 0;
  const isNegative = value < 0;

  return (
    <span
      className={cn(
        "font-mono text-sm font-medium",
        isPositive && "text-[var(--up)]",
        isNegative && "text-[var(--down)]",
        !isPositive && !isNegative && "text-muted-foreground",
        className
      )}
    >
      {showSign && isPositive && "+"}
      {value.toFixed(2)}
      {suffix}
    </span>
  );
}
