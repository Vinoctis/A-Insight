import { type NextRequest, NextResponse } from "next/server";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");

  if (!q || q.trim().length === 0) {
    return NextResponse.json([]);
  }

  try {
    const res = await fetch(
      `${DATA_SERVICE_URL}/stock/search?q=${encodeURIComponent(q.trim())}`,
    );

    if (!res.ok) {
      return NextResponse.json([], { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([], { status: 502 });
  }
}
