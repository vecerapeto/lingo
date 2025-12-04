import { NextRequest, NextResponse } from "next/server";
import db from "@/db/drizzle";
import { isAdmin } from "@/lib/admin";
import { units } from "@/db/schema";

export async function GET(req: NextRequest) {
  if (!isAdmin()) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(req.url);

  // Pagination from React Admin
  const start = Number(searchParams.get("_start") ?? 0);
  const end = Number(searchParams.get("_end") ?? 50);

  // Fetch all units
  const all = await db.query.units.findMany();
  const total = all.length;

  // Apply pagination
  const items = all.slice(start, end);

  const res = NextResponse.json(items);

  // Required for React-Admin
  res.headers.set("Content-Range", `units ${start}-${end}/${total}`);
  res.headers.set("Access-Control-Expose-Headers", "Content-Range");
  res.headers.set("Access-Control-Allow-Origin", "*");

  return res;
}

export async function POST(req: NextRequest) {
  if (!isAdmin()) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const data = await db.insert(units).values(body).returning();
  return NextResponse.json(data[0]);
}
