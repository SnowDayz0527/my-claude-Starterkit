import { memoryRepository } from "@/lib/db/memory-repository";
import { resizeImage } from "@/lib/image";
import type { CreateMemoryDto, UpdateMemoryDto } from "@/lib/schemas/memory";
import type { Memory } from "@/types/memory";

const MAX_FILE_BYTES = 20 * 1024 * 1024;

export class MemoryServiceError extends Error {}

function assertImage(file: File) {
  if (!file.type.startsWith("image/")) throw new MemoryServiceError("이미지 파일만 올릴 수 있어요");
  if (file.size > MAX_FILE_BYTES) throw new MemoryServiceError("파일 크기는 20MB 이하여야 해요");
}

async function wrap<T>(fn: () => Promise<T>, message: string): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof MemoryServiceError) throw e;
    throw new MemoryServiceError(message);
  }
}

export const memoryService = {
  list: () => wrap(() => memoryRepository.findAll(), "추억을 불러오지 못했어요"),
  get: (id: string) => wrap(() => memoryRepository.findById(id), "추억을 불러오지 못했어요"),

  create: (dto: CreateMemoryDto) =>
    wrap(async () => {
      assertImage(dto.photo);
      const now = Date.now();
      const memory: Memory = {
        id: crypto.randomUUID(),
        title: dto.title,
        note: dto.note,
        takenAt: dto.takenAt,
        gallery: dto.gallery,
        photo: await resizeImage(dto.photo),
        createdAt: now,
        updatedAt: now,
      };
      await memoryRepository.save(memory);
      return memory;
    }, "추억을 저장하지 못했어요"),

  update: (id: string, dto: UpdateMemoryDto) =>
    wrap(async () => {
      const prev = await memoryRepository.findById(id);
      if (!prev) throw new MemoryServiceError("추억을 찾을 수 없어요");
      let photo = prev.photo;
      if (dto.photo) {
        assertImage(dto.photo);
        photo = await resizeImage(dto.photo);
      }
      const next: Memory = {
        ...prev,
        title: dto.title,
        note: dto.note,
        takenAt: dto.takenAt,
        gallery: dto.gallery,
        photo,
        updatedAt: Date.now(),
      };
      await memoryRepository.save(next);
      return next;
    }, "추억을 수정하지 못했어요"),

  remove: (id: string) => wrap(() => memoryRepository.remove(id), "추억을 삭제하지 못했어요"),
};
