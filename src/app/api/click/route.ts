import { NextResponse } from "next/server";
import { incrementClick } from "@/lib/clicks";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((l) => l.id));

export async function POST(req: Request) {
  let id: unknown;
  try {
    ({ id } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식" }, { status: 400 });
  }

  // 등록된 링크만 집계 (임의의 키가 DB에 쌓이는 것 방지)
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const ok = await incrementClick(id);
    if (!ok) {
      return NextResponse.json({ error: "DB가 설정되지 않음" }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/click] 집계 실패:", err);
    return NextResponse.json({ error: "집계 실패" }, { status: 500 });
  }
}
