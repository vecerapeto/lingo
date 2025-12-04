import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import db from "@/db/drizzle";
import { units } from "@/db/schema"; // <- tvoja units tabuľka
import { isAdmin } from "@/lib/admin";

// PARAMETER musí presne zodpovedať názvu súboru [unitId]
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ unitId: string }> }
) {
  const { unitId } = await context.params;
  const id = Number(unitId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db.query.units.findFirst({
    where: eq(units.id, id),
  });

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ unitId: string }> }
) {
  const { unitId } = await context.params;
  const id = Number(unitId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const body = await request.json();

  const data = await db
    .update(units)
    .set(body)
    .where(eq(units.id, id))
    .returning();

  return NextResponse.json(data[0]);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ unitId: string }> }
) {
  const { unitId } = await context.params;
  const id = Number(unitId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db
    .delete(units)
    .where(eq(units.id, id))
    .returning();

  return NextResponse.json(data[0]);

}
