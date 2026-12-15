import { Suspense } from "react";
import { MemoryDetail } from "@/components/memory/memory-detail";

async function MemoryContent({ params }: Pick<PageProps<"/memories/[id]">, "params">) {
  const { id } = await params;
  return <MemoryDetail id={id} />;
}

export default function MemoryPage({ params }: PageProps<"/memories/[id]">) {
  // params 접근을 Suspense로 감싸 정적 프리렌더링과 충돌하지 않게 함
  return (
    <Suspense fallback={<p className="py-20 text-center text-muted-foreground">불러오는 중...</p>}>
      <MemoryContent params={params} />
    </Suspense>
  );
}
