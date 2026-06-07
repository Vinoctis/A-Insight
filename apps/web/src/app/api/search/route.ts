import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { stocks } from "@/lib/db/schema";
import { like, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");

  if (!q || q.trim().length === 0) {
    return NextResponse.json([]);
  }

  const query = q.trim();
  const pattern = `%${query}%`;

  try {
    const results = db
      .select({
        symbol: stocks.symbol,
        name: stocks.name,
      })
      .from(stocks)
      .where(or(like(stocks.symbol, pattern), like(stocks.name, pattern)))
      .limit(20)
      .all();

    const data = results.map((r) => ({
      symbol: r.symbol,
      name: r.name,
      price: 0,
      changePct: 0,
    }));

    return NextResponse.json(data);
  } catch (e) {
    console.error("[search]", e);
    return NextResponse.json([], { status: 500 });
  }
}
