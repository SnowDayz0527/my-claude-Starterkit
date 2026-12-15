import { create } from "zustand";
import { memoryService } from "@/lib/services/memory-service";
import type { CreateMemoryDto, UpdateMemoryDto } from "@/lib/schemas/memory";
import type { Memory } from "@/types/memory";

interface MemoryState {
  memories: Memory[];
  loaded: boolean;
  load: () => Promise<void>;
  create: (dto: CreateMemoryDto) => Promise<void>;
  update: (id: string, dto: UpdateMemoryDto) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

// 에러는 호출한 UI에서 토스트로 처리하도록 그대로 던진다
export const useMemoryStore = create<MemoryState>((set) => ({
  memories: [],
  loaded: false,
  load: async () => {
    const memories = await memoryService.list();
    set({ memories, loaded: true });
  },
  create: async (dto) => {
    await memoryService.create(dto);
    set({ memories: await memoryService.list() });
  },
  update: async (id, dto) => {
    await memoryService.update(id, dto);
    set({ memories: await memoryService.list() });
  },
  remove: async (id) => {
    await memoryService.remove(id);
    set({ memories: await memoryService.list() });
  },
}));
