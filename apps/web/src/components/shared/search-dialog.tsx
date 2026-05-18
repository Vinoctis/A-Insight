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
import { Search } from "lucide-react";
import { templateList } from "@/data/templates";
import { watchlistStocks } from "@/data/mock";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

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
      router.push(value);
    },
    [router]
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
        <CommandInput placeholder="搜索公司、产业链、板块..." />
        <CommandList>
          <CommandEmpty>未找到相关结果</CommandEmpty>
          <CommandGroup heading="产业链">
            {templateList.map((t) => (
              <CommandItem
                key={t.id}
                value={t.name}
                onSelect={() => handleSelect(`/industries/${t.id}`)}
              >
                <span className="font-medium">{t.name}</span>
                <span className="ml-2 text-muted-foreground text-xs">
                  {t.segmentCount}个环节
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="自选股">
            {watchlistStocks.slice(0, 5).map((s) => (
              <CommandItem
                key={s.code}
                value={`${s.name} ${s.code}`}
                onSelect={() => handleSelect(`/search?q=${s.code}`)}
              >
                <span className="font-medium">{s.name}</span>
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  {s.code}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
