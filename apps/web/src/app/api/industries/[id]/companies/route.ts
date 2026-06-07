import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { industries, companyCache } from "@/lib/db/schema";
import { eq, inArray } from "drizzle-orm";
import type { IndustryChain } from "@/lib/types";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const row = db.select().from(industries).where(eq(industries.id, id)).get();
  if (!row) {
    return NextResponse.json({ error: "Industry not found" }, { status: 404 });
  }

  const chain: IndustryChain = JSON.parse(row.chainData);
  const allCompanies = chain.segments.flatMap((seg) =>
    seg.companies.map((c) => ({ ...c, segmentId: seg.id, segmentName: seg.name })),
  );

  const symbols = [...new Set(allCompanies.map((c) => c.symbol))];
  const now = Date.now();

  // Check cache
  const cached = symbols.length > 0
    ? db.select().from(companyCache).where(inArray(companyCache.symbol, symbols)).all()
    : [];

  const cachedMap = new Map(cached.map((c) => [c.symbol, c]));
  const staleSymbols = symbols.filter((s) => {
    const entry = cachedMap.get(s);
    if (!entry) return true;
    return now - entry.fetchedAt.getTime() > CACHE_TTL_MS;
  });

  // Fetch fresh data for stale symbols from data-service
  if (staleSymbols.length > 0) {
    try {
      const res = await fetch(
        `${DATA_SERVICE_URL}/stock/batch-metrics?symbols=${staleSymbols.join(",")}`,
        { signal: AbortSignal.timeout(10000) },
      );
      if (res.ok) {
        const metricsMap: Record<string, Record<string, unknown>> = await res.json();
        const fetchedAt = new Date();

        for (const [symbol, metrics] of Object.entries(metricsMap)) {
          db.insert(companyCache)
            .values({
              symbol,
              name: (metrics.name as string) || symbol,
              exchange: null,
              metricsJson: JSON.stringify(metrics),
              revenueBreakdown: null,
              fetchedAt,
            })
            .onConflictDoNothing()
            .run();

          // Update if already exists
          db.update(companyCache)
            .set({ metricsJson: JSON.stringify(metrics), fetchedAt })
            .where(eq(companyCache.symbol, symbol))
            .run();

          cachedMap.set(symbol, {
            symbol,
            name: (metrics.name as string) || symbol,
            exchange: null,
            metricsJson: JSON.stringify(metrics),
            revenueBreakdown: null,
            fetchedAt,
          });
        }
      }
    } catch {
      // data-service unavailable — use stale cache or template data
    }
  }

  // Build response merging template info with live metrics
  const result = allCompanies.map((company) => {
    const cache = cachedMap.get(company.symbol);
    const metrics = cache?.metricsJson ? JSON.parse(cache.metricsJson) : null;

    return {
      symbol: company.symbol,
      name: company.name,
      role: company.role,
      marketShare: company.marketShare ?? null,
      segmentId: company.segmentId,
      segmentName: company.segmentName,
      metrics: metrics
        ? {
            price: metrics.price,
            changePct: metrics.changePct,
            marketCap: metrics.marketCap,
            peRatioTTM: metrics.peRatioTTM,
            pbRatio: metrics.pbRatio,
            turnoverRate: metrics.turnoverRate,
          }
        : null,
    };
  });

  return NextResponse.json(result);
}
