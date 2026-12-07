import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

const COLLECTION = "clicks";

/** 링크별 클릭 수를 { linkId: count } 형태로 반환. DB 미설정/오류 시 빈 객체. */
export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const db = await getDb();
    if (!db) return {};
    const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("[clicks] 조회 실패", err);
    return {};
  }
}

/** 클릭 수 1 증가 후 새 값을 반환. DB 미설정 시 null. */
export async function incrementClick(linkId: string): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;
  const doc = await db
    .collection<ClickDoc>(COLLECTION)
    .findOneAndUpdate(
      { _id: linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
  return doc?.count ?? null;
}
