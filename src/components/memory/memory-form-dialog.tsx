"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PhotoDropzone } from "@/components/memory/photo-dropzone";
import { GALLERIES, type GalleryId } from "@/lib/galleries";
import { memoryFormSchema, type MemoryFormValues } from "@/lib/schemas/memory";
import { MemoryServiceError } from "@/lib/services/memory-service";
import { cn } from "@/lib/utils";
import { useMemoryStore } from "@/stores/memory-store";
import type { Memory } from "@/types/memory";

interface MemoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  memory?: Memory; // 있으면 수정 모드
  defaultGallery?: GalleryId; // 새로 올릴 때 기본 선택될 갤러리
}

const today = () => new Date().toISOString().slice(0, 10);

export function MemoryFormDialog({ open, onOpenChange, memory, defaultGallery }: MemoryFormDialogProps) {
  // 열릴 때마다 폼 상태를 새로 만들기 위해 내부 폼을 조건부 렌더링
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{memory ? "사진 수정" : "새 사진 올리기"}</DialogTitle>
        </DialogHeader>
        {open && (
          <MemoryForm memory={memory} defaultGallery={defaultGallery} onDone={() => onOpenChange(false)} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function MemoryForm({
  memory,
  defaultGallery,
  onDone,
}: {
  memory?: Memory;
  defaultGallery?: GalleryId;
  onDone: () => void;
}) {
  const { create, update } = useMemoryStore();
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState<string>();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<MemoryFormValues>({
    resolver: zodResolver(memoryFormSchema),
    defaultValues: {
      title: memory?.title ?? "",
      note: memory?.note ?? "",
      takenAt: memory?.takenAt ?? today(),
      // 갤러리가 없는 이전 사진은 선택하도록 비워 둠
      gallery: memory?.gallery ?? defaultGallery,
    },
  });
  const selectedGallery = useWatch({ control, name: "gallery" });

  const onSubmit = async (values: MemoryFormValues) => {
    if (!memory && !photo) {
      setPhotoError("사진을 선택해 주세요");
      return;
    }
    try {
      if (memory) {
        await update(memory.id, { ...values, photo: photo ?? undefined });
        toast.success("사진을 수정했어요");
      } else if (photo) {
        await create({ ...values, photo });
        toast.success("사진을 올렸어요");
      }
      onDone();
    } catch (e) {
      toast.error(e instanceof MemoryServiceError ? e.message : "문제가 발생했어요");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <PhotoDropzone
        file={photo}
        existing={memory?.photo}
        error={photoError}
        onChange={(f) => {
          setPhoto(f);
          setPhotoError(undefined);
        }}
      />
      <div className="space-y-1.5">
        <Label>갤러리</Label>
        <div className="flex gap-2">
          {GALLERIES.map((g) => (
            <Button
              key={g.id}
              type="button"
              variant={selectedGallery === g.id ? "default" : "outline"}
              className={cn("flex-1")}
              onClick={() => setValue("gallery", g.id, { shouldValidate: true })}
            >
              {g.name}
            </Button>
          ))}
        </div>
        {errors.gallery && <p className="text-sm text-destructive">{errors.gallery.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="title">제목</Label>
        <Input id="title" {...register("title")} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="takenAt">날짜</Label>
        <Input id="takenAt" type="date" {...register("takenAt")} />
        {errors.takenAt && <p className="text-sm text-destructive">{errors.takenAt.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="note">메모</Label>
        <Textarea id="note" rows={4} {...register("note")} />
        {errors.note && <p className="text-sm text-destructive">{errors.note.message}</p>}
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          취소
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "저장 중..." : "저장"}
        </Button>
      </DialogFooter>
    </form>
  );
}
