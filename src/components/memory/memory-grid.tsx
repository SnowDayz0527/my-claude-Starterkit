"use client";

import { useEffect } from "react";
import { Images } from "lucide-react";
import { toast } from "sonner";
import { MemoryCard } from "@/components/memory/memory-card";
import type { GalleryId } from "@/lib/galleries";
import { useMemoryStore } from "@/stores/memory-store";

// gallery가 없으면 전체갤러리(모든 사진)
export function MemoryGrid({ gallery }: { gallery?: GalleryId }) {
  const { memories, loaded, load } = useMemoryStore();

  useEffect(() => {
    load().catch((e: Error) => toast.error(e.message));
  }, [load]);

  if (!loaded) return <p className="py-20 text-center text-muted-foreground">불러오는 중...</p>;

  const visible = gallery ? memories.filter((m) => m.gallery === gallery) : memories;

  if (visible.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-muted-foreground">
        <Images className="size-12" />
        <p>
          {gallery
            ? "아직 올린 사진이 없어요. 첫 사진을 올려 보세요!"
            : "아직 사진이 없어요. 갤러리1~3에서 사진을 올려 보세요!"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {visible.map((m) => (
        <MemoryCard key={m.id} memory={m} showGallery={!gallery} />
      ))}
    </div>
  );
}
