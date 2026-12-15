"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { MemoryFormDialog } from "@/components/memory/memory-form-dialog";
import { getGalleryName } from "@/lib/galleries";
import { useObjectUrl } from "@/lib/use-object-url";
import { useMemoryStore } from "@/stores/memory-store";

export function MemoryDetail({ id }: { id: string }) {
  const router = useRouter();
  const { memories, loaded, load, remove } = useMemoryStore();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const memory = memories.find((m) => m.id === id);
  const url = useObjectUrl(memory?.photo);

  useEffect(() => {
    if (!loaded) load().catch((e: Error) => toast.error(e.message));
  }, [loaded, load]);

  if (!loaded) return <p className="py-20 text-center text-muted-foreground">불러오는 중...</p>;
  if (!memory) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        <p>사진을 찾을 수 없어요.</p>
        <Link href="/" className="underline">전체갤러리로</Link>
      </div>
    );
  }

  // 소속 갤러리가 있으면 그 갤러리로, 없으면 전체갤러리로 돌아감
  const backHref = memory.gallery ? `/gallery/${memory.gallery}` : "/";
  const backLabel = memory.gallery ? getGalleryName(memory.gallery) : "전체갤러리";

  const handleDelete = async () => {
    try {
      await remove(memory.id);
      toast.success("사진을 삭제했어요");
      router.push(backHref);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "삭제하지 못했어요");
    }
  };

  return (
    <article className="space-y-4">
      <Link href={backHref} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline">
        <ArrowLeft className="size-4" /> {backLabel}
      </Link>
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt={memory.title} className="w-full rounded-lg" />
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{memory.title}</h1>
          <p className="text-sm text-muted-foreground">
            {memory.takenAt}
            {memory.gallery && ` · ${getGalleryName(memory.gallery)}`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="size-4" /> 수정
          </Button>
          <Button variant="outline" size="sm" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="size-4" /> 삭제
          </Button>
        </div>
      </div>
      {memory.note && <p className="whitespace-pre-wrap leading-relaxed">{memory.note}</p>}

      <MemoryFormDialog open={editOpen} onOpenChange={setEditOpen} memory={memory} />
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>이 사진을 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>삭제하면 사진과 메모를 되돌릴 수 없어요.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
