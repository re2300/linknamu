import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number };

const COLLECTION = "clicks";

/** 링크별 클릭 수를 { [linkId]: count } 형태로 반환합니다. DB를 쓸 수 없으면 null. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  try {
    const db = await getDb();
    if (!db) return null;
    const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("[clicks] 클릭 수 조회 실패:", err);
    return null;
  }
}

/** 링크 클릭 수를 1 올립니다. 성공하면 true. */
export async function incrementClick(linkId: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  await db
    .collection<ClickDoc>(COLLECTION)
    .updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
  return true;
}
