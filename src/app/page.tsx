import { MemoryGrid } from "@/components/memory/memory-grid";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">전체갤러리</h1>
      <MemoryGrid />
    </div>
  );
}
