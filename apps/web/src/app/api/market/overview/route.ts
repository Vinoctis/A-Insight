import { NextResponse } from "next/server";

const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || "http://localhost:8100";

export async function GET() {
  try {
    const [indicesRes, fundFlowRes] = await Promise.allSettled([
      fetch(`${DATA_SERVICE_URL}/market/indices`, { next: { revalidate: 60 } }),
      fetch(`${DATA_SERVICE_URL}/market/fund-flow`, { next: { revalidate: 60 } }),
    ]);

    const indices =
      indicesRes.status === "fulfilled" && indicesRes.value.ok
        ? await indicesRes.value.json()
        : [];

    const fundFlow =
      fundFlowRes.status === "fulfilled" && fundFlowRes.value.ok
        ? await fundFlowRes.value.json()
        : [];

    return NextResponse.json({ indices, fundFlow });
  } catch {
    return NextResponse.json({ indices: [], fundFlow: [] }, { status: 502 });
  }
}
