import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import db from "@/db/drizzle";
import { courses } from "@/db/schema"; // <- tvoja courses tabuľka
import { isAdmin } from "@/lib/admin";

// PARAMETER musí presne zodpovedať názvu súboru [courseId]
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await context.params;
  const id = Number(courseId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db.query.courses.findFirst({
    where: eq(courses.id, id),
  });

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await context.params;
  const id = Number(courseId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const body = await request.json();

  const data = await db
    .update(courses)
    .set(body)
    .where(eq(courses.id, id))
    .returning();

  return NextResponse.json(data[0]);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await context.params;
  const id = Number(courseId);

  if (!isAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const data = await db
    .delete(courses)
    .where(eq(courses.id, id))
    .returning();

  return NextResponse.json(data[0]);
}
