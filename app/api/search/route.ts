import { NextRequest, NextResponse } from "next/server";
import { searchTickers } from "@/lib/fmp";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  if (!q) return NextResponse.json([]);
  const results = await searchTickers(q);
  return NextResponse.json(results);
}
