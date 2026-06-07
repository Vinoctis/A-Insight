import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { industries } from "@/lib/db/schema";
import { nanoid } from "nanoid";

export async function GET() {
  const rows = db
    .select()
    .from(industries)
    .orderBy(industries.sortOrder)
    .all();

  const result = rows.map((row) => {
    const chain = JSON.parse(row.chainData);
    return {
      id: row.id,
      name: row.name,
      nameEn: row.nameEn,
      templateId: row.templateId,
      sortOrder: row.sortOrder,
      updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : null,
      chain,
    };
  });

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, nameEn, chainData } = body;

  if (!name || !chainData) {
    return NextResponse.json(
      { error: "name and chainData are required" },
      { status: 400 },
    );
  }

  const id = nanoid(12);
  const now = new Date();

  db.insert(industries)
    .values({
      id,
      name,
      nameEn: nameEn || null,
      templateId: null,
      chainData: typeof chainData === "string" ? chainData : JSON.stringify(chainData),
      sortOrder: 0,
      createdAt: now,
      updatedAt: now,
    })
    .run();

  return NextResponse.json({ id, name }, { status: 201 });
}
