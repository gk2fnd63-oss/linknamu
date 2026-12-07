import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

const validIds = new Set(profile.links.map((l) => l.id));

// 링크별 클릭 수 조회 (모든 링크를 한 번에)
export async function GET() {
  try {
    const col = await getClicksCollection();
    if (!col) return NextResponse.json({ counts: {}, enabled: false });
    const docs = await col.find({ _id: { $in: Array.from(validIds) } }).toArray();
    const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));
    return NextResponse.json({ counts, enabled: true });
  } catch (err) {
    console.error("[clicks] GET failed", err);
    return NextResponse.json({ error: "database unavailable" }, { status: 503 });
  }
}

// 링크 클릭 1회 기록
export async function POST(req: Request) {
  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  if (!id || !validIds.has(id)) {
    return NextResponse.json({ error: "invalid link id" }, { status: 400 });
  }
  try {
    const col = await getClicksCollection();
    if (!col) return NextResponse.json({ ok: false, enabled: false });
    await col.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[clicks] POST failed", err);
    return NextResponse.json({ error: "database unavailable" }, { status: 503 });
  }
}
