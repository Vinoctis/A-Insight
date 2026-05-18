import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { watchlist } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

/** GET /api/watchlist — Return all watchlist items with live price data. */
export async function GET() {
  try {
    const items = db.select().from(watchlist).all();

    if (items.length === 0) {
      return NextResponse.json([]);
    }

    // Fetch live prices from data-service for all symbols
    const symbols = items.map((i) => i.symbol).join(",");
    let metricsMap: Record<string, { price: number; changePct: number }> = {};

    try {
      const res = await fetch(
        `${DATA_SERVICE_URL}/stock/batch-metrics?symbols=${symbols}`,
      );
      if (res.ok) {
        metricsMap = await res.json();
      }
    } catch {
      // Live data unavailable — return stored info without prices
    }

    const result = items.map((item) => {
      const live = metricsMap[item.symbol];
      return {
        code: item.symbol,
        name: item.name,
        price: live?.price ?? 0,
        changePct: live?.changePct ?? 0,
      };
    });

    return NextResponse.json(result);
  } catch (e) {
    console.error("[watchlist GET]", e);
    return NextResponse.json([], { status: 500 });
  }
}

/** POST /api/watchlist — Add a stock to watchlist. Body: { symbol, name } */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbol, name } = body;

    if (!symbol || !name) {
      return NextResponse.json(
        { error: "symbol and name are required" },
        { status: 400 },
      );
    }

    db.insert(watchlist)
      .values({
        symbol,
        name,
        addedAt: new Date(),
      })
      .onConflictDoNothing()
      .run();

    return NextResponse.json({ success: true, symbol, name });
  } catch (e) {
    console.error("[watchlist POST]", e);
    return NextResponse.json({ error: "Failed to add" }, { status: 500 });
  }
}

/** DELETE /api/watchlist?symbol=xxx — Remove a stock from watchlist. */
export async function DELETE(request: NextRequest) {
  try {
    const symbol = request.nextUrl.searchParams.get("symbol");

    if (!symbol) {
      return NextResponse.json(
        { error: "symbol is required" },
        { status: 400 },
      );
    }

    db.delete(watchlist).where(eq(watchlist.symbol, symbol)).run();
    return NextResponse.json({ success: true, symbol });
  } catch (e) {
    console.error("[watchlist DELETE]", e);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
