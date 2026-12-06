import { NextResponse } from "next/server";
import { getStudioSession } from "@/lib/auth";

export async function GET() {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  return NextResponse.json({ user }, { status: 200 });
}
