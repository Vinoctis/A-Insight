"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Search, Loader2 } from "lucide-react";
import { useIndustryList } from "@/lib/hooks/use-industries";
import { useSearch } from "@/hooks/use-search";
import { StockChange } from "@/components/shared/stock-change";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { results, loading, search, clear } = useSearch();
  const { data: industries } = useIndustryList();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = useCallback(
    (value: string) => {
      setOpen(false);
      clear();
      router.push(value);
    },
    [router, clear]
  );

  const handleValueChange = useCallback(
    (value: string) => {
      search(value);
    },
    [search]
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm text-muted-foreground hover:bg-secondary transition-colors"
      >
        <Search className="h-3.5 w-3.5" />
        <span>搜索公司、产业链、板块...</span>
        <kbd className="ml-2 hidden rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono font-medium text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="搜索公司、产业链、板块..."
          onValueChange={handleValueChange}
        />
        <CommandList>
          <CommandEmpty>
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>搜索中...</span>
              </div>
            ) : (
              "未找到相关结果"
            )}
          </CommandEmpty>
          {/* Live search results from BFF */}
          {results.length > 0 && (
            <CommandGroup heading="搜索结果">
              {results.map((stock) => (
                <CommandItem
                  key={stock.symbol}
                  value={`${stock.name} ${stock.symbol}`}
                  onSelect={() => handleSelect(`/search?q=${stock.symbol}`)}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{stock.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {stock.symbol}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs">
                        {(stock.price ?? 0).toFixed(2)}
                      </span>
                      <StockChange value={stock.changePct} className="text-xs" />
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          {/* Industry chains from API */}
          <CommandGroup heading="产业链">
            {(industries || []).map((t) => (
              <CommandItem
                key={t.id}
                value={t.name}
                onSelect={() => handleSelect(`/industries/${t.id}`)}
              >
                <span className="font-medium">{t.name}</span>
                <span className="ml-2 text-muted-foreground text-xs">
                  {t.chain.segments.length}个环节
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
