"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SearchDialog } from "@/components/shared/search-dialog";
import { TrendingUp } from "lucide-react";

const navItems = [
  { label: "信息收集", href: "/" },
  { label: "产业链", href: "/industries" },
  { label: "决策中心", href: "/search" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-border bg-[#0c0e12] flex items-center px-4 gap-4">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <TrendingUp className="h-5 w-5 text-primary" />
        <span className="text-sm font-semibold text-foreground">
          InvestAdvisor
        </span>
      </Link>

      {/* Search */}
      <div className="flex-1 flex justify-center">
        <SearchDialog />
      </div>

      {/* Nav Pills */}
      <nav className="flex items-center gap-1 shrink-0">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Online indicator */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        在线
      </div>
    </header>
  );
}
