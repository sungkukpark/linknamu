import { NextResponse } from "next/server";
import { linkIds } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getClickCounts());
}

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !linkIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const count = await incrementClick(linkId);
    if (count === null) {
      return NextResponse.json({ error: "DB가 설정되지 않았습니다." }, { status: 503 });
    }
    return NextResponse.json({ linkId, count });
  } catch (err) {
    console.error("[clicks] 기록 실패", err);
    return NextResponse.json({ error: "클릭 기록에 실패했습니다." }, { status: 500 });
  }
}
