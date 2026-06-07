import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { industries } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { IndustryChain } from "@/lib/types";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const row = db.select().from(industries).where(eq(industries.id, id)).get();

  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const chainData: IndustryChain = JSON.parse(row.chainData);

  return NextResponse.json({
    id: row.id,
    name: row.name,
    nameEn: row.nameEn,
    templateId: row.templateId,
    notes: row.notes,
    chain: chainData,
    updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : null,
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();
  const { name, nameEn, chainData, notes } = body;

  const existing = db.select().from(industries).where(eq(industries.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (name !== undefined) updates.name = name;
  if (nameEn !== undefined) updates.nameEn = nameEn;
  if (notes !== undefined) updates.notes = notes;
  if (chainData !== undefined) {
    updates.chainData = typeof chainData === "string" ? chainData : JSON.stringify(chainData);
  }

  db.update(industries).set(updates).where(eq(industries.id, id)).run();

  return NextResponse.json({ id, updated: true });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  db.delete(industries).where(eq(industries.id, id)).run();
  return NextResponse.json({ id, deleted: true });
}
