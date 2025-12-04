import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import db from "@/db/drizzle";
import { challengeOptions } from "@/db/schema";
import { isAdmin } from "@/lib/admin";

// PARAMETER MUSÍ PRESNE ZODPOVEDAŤ NÁZVU SÚBORU [challengeOptionId]
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ challengeOptionId: string }> }
) {
  const { challengeOptionId } = await context.params; // musíme await
  const id = Number(challengeOptionId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db.query.challengeOptions.findFirst({
    where: eq(challengeOptions.id, id),
  });

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ challengeOptionId: string }> }
) {
  const { challengeOptionId } = await context.params;
  const id = Number(challengeOptionId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const body = await request.json();

  const data = await db
    .update(challengeOptions)
    .set(body)
    .where(eq(challengeOptions.id, id))
    .returning();

  return NextResponse.json(data[0]);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ challengeOptionId: string }> }
) {
  const { challengeOptionId } = await context.params;
  const id = Number(challengeOptionId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db
    .delete(challengeOptions)
    .where(eq(challengeOptions.id, id))
    .returning();

  return NextResponse.json(data[0]);
}
