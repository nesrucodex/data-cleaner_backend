import { dmsPrisma, entitiesPrisma } from "../../config/db";

export type DbName = "entities" | "dms";

export async function queryRaw(db: DbName, sql: string): Promise<any[]> {
  // WARNING: using $queryRawUnsafe to execute AI-generated SQL. Ensure validation upstream.
  if (db === "entities") {
    return (await (entitiesPrisma as any).$queryRawUnsafe(sql)) as any[];
  }
  return (await (dmsPrisma as any).$queryRawUnsafe(sql)) as any[];
}

export async function healthCheck() {
  const res: Record<DbName, boolean> = { entities: false, dms: false };
  try {
    await (entitiesPrisma as any).$queryRawUnsafe("SELECT 1 as ok");
    res.entities = true;
  } catch {}
  try {
    await (dmsPrisma as any).$queryRawUnsafe("SELECT 1 as ok");
    res.dms = true;
  } catch {}
  return res;
}
