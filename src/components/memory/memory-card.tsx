"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { getGalleryName } from "@/lib/galleries";
import { useObjectUrl } from "@/lib/use-object-url";
import type { Memory } from "@/types/memory";

export function MemoryCard({ memory, showGallery }: { memory: Memory; showGallery?: boolean }) {
  const url = useObjectUrl(memory.photo);
  return (
    <Link href={`/memories/${memory.id}`}>
      <Card className="overflow-hidden p-0 transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-muted">
          {url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt={memory.title} className="h-full w-full object-cover" />
          )}
          {showGallery && memory.gallery && (
            <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-xs text-white">
              {getGalleryName(memory.gallery)}
            </span>
          )}
        </div>
        <div className="px-3 pb-3">
          <p className="truncate font-medium">{memory.title}</p>
          <p className="text-xs text-muted-foreground">{memory.takenAt}</p>
        </div>
      </Card>
    </Link>
  );
}
