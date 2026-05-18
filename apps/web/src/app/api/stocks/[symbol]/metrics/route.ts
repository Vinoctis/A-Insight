import { type NextRequest, NextResponse } from "next/server";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol } = await params;

  try {
    const res = await fetch(`${DATA_SERVICE_URL}/stock/${symbol}/metrics`);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Stock ${symbol} not found` },
        { status: res.status },
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Data service unavailable" },
      { status: 502 },
    );
  }
}
