import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import db from "@/db/drizzle";
import { lessons } from "@/db/schema"; // <- tvoja lessons tabuľka
import { isAdmin } from "@/lib/admin";

// PARAMETER musí presne zodpovedať názvu súboru [lessonId]
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ lessonId: string }> }
) {
  const { lessonId } = await context.params;
  const id = Number(lessonId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db.query.lessons.findFirst({
    where: eq(lessons.id, id),
  });

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ lessonId: string }> }
) {
  const { lessonId } = await context.params;
  const id = Number(lessonId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const body = await request.json();

  const data = await db
    .update(lessons)
    .set(body)
    .where(eq(lessons.id, id))
    .returning();

  return NextResponse.json(data[0]);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ lessonId: string }> }
) {
  const { lessonId } = await context.params;
  const id = Number(lessonId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db
    .delete(lessons)
    .where(eq(lessons.id, id))
    .returning();

  return NextResponse.json(data[0]);
}
