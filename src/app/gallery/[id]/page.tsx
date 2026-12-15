import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddMemoryButton } from "@/components/memory/add-memory-button";
import { MemoryGrid } from "@/components/memory/memory-grid";
import { getGalleryName, isGalleryId } from "@/lib/galleries";

async function GalleryContent({ params }: Pick<PageProps<"/gallery/[id]">, "params">) {
  const { id } = await params;
  if (!isGalleryId(id)) notFound();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{getGalleryName(id)}</h1>
        <AddMemoryButton gallery={id} />
      </div>
      <MemoryGrid gallery={id} />
    </div>
  );
}

export default function GalleryPage({ params }: PageProps<"/gallery/[id]">) {
  // params 접근을 Suspense로 감싸 정적 프리렌더링과 충돌하지 않게 함
  return (
    <Suspense fallback={<p className="py-20 text-center text-muted-foreground">불러오는 중...</p>}>
      <GalleryContent params={params} />
    </Suspense>
  );
}
