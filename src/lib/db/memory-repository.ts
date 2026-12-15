import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { Memory } from "@/types/memory";

interface MemoryDB extends DBSchema {
  memories: {
    key: string;
    value: Memory;
    indexes: { "by-takenAt": string };
  };
}

let dbPromise: Promise<IDBPDatabase<MemoryDB>> | null = null;

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<MemoryDB>("memory-box", 1, {
      upgrade(db) {
        const store = db.createObjectStore("memories", { keyPath: "id" });
        store.createIndex("by-takenAt", "takenAt");
      },
    });
  }
  return dbPromise;
}

export const memoryRepository = {
  async findAll(): Promise<Memory[]> {
    const db = await getDb();
    const all = await db.getAll("memories");
    // 촬영일 내림차순, 같은 날이면 최근 등록순
    return all.sort((a, b) => b.takenAt.localeCompare(a.takenAt) || b.createdAt - a.createdAt);
  },
  async findById(id: string): Promise<Memory | undefined> {
    return (await getDb()).get("memories", id);
  },
  async save(memory: Memory): Promise<void> {
    await (await getDb()).put("memories", memory);
  },
  async remove(id: string): Promise<void> {
    await (await getDb()).delete("memories", id);
  },
};
