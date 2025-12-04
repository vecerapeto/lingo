import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import db from "@/db/drizzle";
import { challenges } from "@/db/schema"; // <-- tvoja challenges tabuľka
import { isAdmin } from "@/lib/admin";

// PARAMETER MUSÍ PRESNE ZODPOVEDAŤ názvu súboru [challengeId]
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ challengeId: string }> } // musí byť Promise
) {
  const { challengeId } = await context.params;
  const id = Number(challengeId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db.query.challenges.findFirst({
    where: eq(challenges.id, id),
  });

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ challengeId: string }> }
) {
  const { challengeId } = await context.params;
  const id = Number(challengeId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const body = await request.json();

  const data = await db
    .update(challenges)
    .set(body)
    .where(eq(challenges.id, id))
    .returning();

  return NextResponse.json(data[0]);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ challengeId: string }> }
) {
  const { challengeId } = await context.params;
  const id = Number(challengeId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db
    .delete(challenges)
    .where(eq(challenges.id, id))
    .returning();

  return NextResponse.json(data[0]);
}
