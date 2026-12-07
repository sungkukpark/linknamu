import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

declare global {
  // 개발 모드 HMR 시 연결이 중복 생성되지 않도록 전역에 보관
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    return global._mongoClientPromise;
  }
  return new MongoClient(uri).connect();
}

let prodClientPromise: Promise<MongoClient> | null | undefined;

export async function getDb() {
  const promise =
    process.env.NODE_ENV === "development"
      ? getClientPromise()
      : (prodClientPromise ??= getClientPromise());
  if (!promise) return null;
  const client = await promise;
  return client.db(dbName);
}
