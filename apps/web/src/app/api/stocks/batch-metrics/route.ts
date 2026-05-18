import { type NextRequest, NextResponse } from "next/server";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

export async function GET(request: NextRequest) {
  const symbols = request.nextUrl.searchParams.get("symbols");

  if (!symbols) {
    return NextResponse.json({});
  }

  try {
    const res = await fetch(
      `${DATA_SERVICE_URL}/stock/batch-metrics?symbols=${encodeURIComponent(symbols)}`,
    );

    if (!res.ok) {
      return NextResponse.json({}, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({}, { status: 502 });
  }
}
