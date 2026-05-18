"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { TopNav } from "@/components/layout/top-nav";
import { StockChange } from "@/components/shared/stock-change";
import { getTemplate } from "@/data/templates";
import { ChevronRight } from "lucide-react";

export default function CompanyDetailPage() {
  const params = useParams();
  const industryId = params.industryId as string;
  const symbol = params.symbol as string;

  const chain = getTemplate(industryId);

  // Find company across all segments
  const companyInfo = chain?.segments
    .flatMap((s) => s.companies.map((c) => ({ ...c, segment: s })))
    .find((c) => c.symbol === symbol);

  if (!chain || !companyInfo) {
    return (
      <div className="flex flex-col h-screen">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground text-sm">未找到该公司信息</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <TopNav />
      <main className="flex-1 overflow-y-auto p-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            首页
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/industries/${industryId}`}
            className="hover:text-foreground transition-colors"
          >
            {chain.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{companyInfo.name}</span>
        </div>

        {/* Company Header */}
        <div className="rounded-lg border border-border bg-card p-6 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {companyInfo.name}
              </h1>
              <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                <span className="font-mono">{companyInfo.symbol}</span>
                <span>•</span>
                <span>{companyInfo.segment.name}</span>
                <span>•</span>
                <span>{companyInfo.role}</span>
              </div>
            </div>
            <div className="text-right">
              {companyInfo.listed ? (
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400 border border-emerald-500/20">
                  已上市
                </span>
              ) : (
                <span className="rounded bg-slate-500/10 px-2 py-0.5 text-xs text-slate-400 border border-slate-500/20">
                  未上市
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Key Metrics (mock data since BFF not ready) */}
        <div className="grid grid-cols-5 gap-3 mb-4">
          {[
            { label: "当前价格", value: "-", unit: "" },
            { label: "市值", value: "-", unit: "亿" },
            { label: "市盈率(TTM)", value: "-", unit: "" },
            { label: "市净率", value: "-", unit: "" },
            {
              label: "市场份额",
              value: companyInfo.marketShare
                ? `${(companyInfo.marketShare * 100).toFixed(1)}`
                : "-",
              unit: "%",
            },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border bg-card p-3"
            >
              <span className="text-[10px] text-muted-foreground block mb-1">
                {metric.label}
              </span>
              <span className="text-lg font-mono font-semibold text-foreground">
                {metric.value}
                <span className="text-xs text-muted-foreground ml-0.5">
                  {metric.unit}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Position in Chain */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="text-sm font-semibold text-foreground mb-3">
            产业链定位
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-muted-foreground">所属环节</span>
              <p className="text-foreground mt-0.5">
                {companyInfo.segment.name}
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">层级</span>
              <p className="text-foreground mt-0.5 capitalize">
                {companyInfo.segment.tier === "upstream" && "上游"}
                {companyInfo.segment.tier === "midstream" && "中游"}
                {companyInfo.segment.tier === "downstream" && "下游"}
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">环节利润率</span>
              <p className="text-foreground mt-0.5 font-mono">
                {Math.round(companyInfo.segment.profitMarginRange[0] * 100)}% -{" "}
                {Math.round(companyInfo.segment.profitMarginRange[1] * 100)}%
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">环节议价力</span>
              <p className="text-foreground mt-0.5">
                {companyInfo.segment.bargainingPower.level === "high" && "强"}
                {companyInfo.segment.bargainingPower.level === "medium" && "中"}
                {companyInfo.segment.bargainingPower.level === "low" && "弱"}
                ({companyInfo.segment.bargainingPower.score}/10)
              </p>
            </div>
          </div>
        </div>

        {/* Note about missing real data */}
        <div className="mt-4 rounded-lg border border-dashed border-border bg-secondary/30 p-4 text-center">
          <p className="text-xs text-muted-foreground">
            实时行情数据将在数据服务就绪后自动加载
          </p>
        </div>
      </main>
    </div>
  );
}
