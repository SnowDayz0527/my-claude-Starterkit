"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MemoryFormDialog } from "@/components/memory/memory-form-dialog";
import type { GalleryId } from "@/lib/galleries";

export function AddMemoryButton({ gallery }: { gallery: GalleryId }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        사진 추가
      </Button>
      <MemoryFormDialog open={open} onOpenChange={setOpen} defaultGallery={gallery} />
    </>
  );
}
