import { NextRequest, NextResponse } from "next/server";
import db from "@/db/drizzle";
import { lessons } from "@/db/schema";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  // React-Admin range parameter
  const rangeParam = searchParams.get("range"); // "[0,9]"
  let start = 0;
  let end = 50;

  if (rangeParam) {
    const parsedRange = JSON.parse(rangeParam);
    start = parsedRange[0];
    end = parsedRange[1] + 1; // slice end je exkluzívny
  }

  const allLessons = await db.query.lessons.findMany();
  const total = allLessons.length;

  const items = allLessons.slice(start, Math.min(end, total));

  const res = NextResponse.json(items);

  res.headers.set(
    "Content-Range",
    `lessons ${start}-${start + items.length - 1}/${total}`
  );
  res.headers.set("Access-Control-Expose-Headers", "Content-Range");
  res.headers.set("Access-Control-Allow-Origin", "*");

  return res;
}
