import { NextResponse } from "next/server";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

export async function GET() {
  try {
    const res = await fetch(`${DATA_SERVICE_URL}/market/sectors`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json([], { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([], { status: 502 });
  }
}
