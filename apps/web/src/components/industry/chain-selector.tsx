"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useIndustryList } from "@/lib/hooks/use-industries";
import { AddIndustryDialog } from "@/components/industry/add-industry-dialog";
import { Plus } from "lucide-react";

interface ChainSelectorProps {
  activeId: string;
}

export function ChainSelector({ activeId }: ChainSelectorProps) {
  const { data: industries } = useIndustryList();

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {(industries || []).map((t) => {
        const isActive = t.id === activeId;
        return (
          <Link
            key={t.id}
            href={`/industries/${t.id}`}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
              isActive
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground hover:border-border",
            )}
          >
            {isActive && (
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            )}
            {t.name}
          </Link>
        );
      })}
      <AddIndustryDialog
        trigger={
          <span className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-muted-foreground border border-dashed border-border hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer">
            <Plus className="h-3 w-3" />
            添加
          </span>
        }
      />
    </div>
  );
}
