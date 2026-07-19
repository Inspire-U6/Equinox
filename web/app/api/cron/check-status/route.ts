import { NextResponse } from "next/server";
import { checkHorsesAndNotify } from "@/lib/notify-job";

export async function GET(request: Request) {
  const secret = new URL(request.url).searchParams.get("secret");
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const result = await checkHorsesAndNotify();
  return NextResponse.json(result);
}
