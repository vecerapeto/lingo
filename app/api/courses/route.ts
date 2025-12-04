import { NextRequest, NextResponse } from "next/server";
import db from "@/db/drizzle";
import { isAdmin } from "@/lib/admin";
import { courses } from "@/db/schema";

export async function GET(req: NextRequest) {
  if (!isAdmin()) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(req.url);

  // React Admin pagination
  const start = Number(searchParams.get("_start") ?? 0);
  const end = Number(searchParams.get("_end") ?? 50);

  // Load data
  const all = await db.query.courses.findMany();
  const total = all.length;

  // Apply pagination
  const items = all.slice(start, end);

  const res = NextResponse.json(items);

  // 🔥 Required for React Admin List
  res.headers.set("Content-Range", `courses ${start}-${end}/${total}`);
  res.headers.set("Access-Control-Expose-Headers", "Content-Range");
  res.headers.set("Access-Control-Allow-Origin", "*");

  return res;
}

export async function POST(req: NextRequest) {
  if (!isAdmin()) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const data = await db.insert(courses).values(body).returning();
  return NextResponse.json(data[0]);
}
