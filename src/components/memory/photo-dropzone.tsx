"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { useObjectUrl } from "@/lib/use-object-url";
import { cn } from "@/lib/utils";

interface PhotoDropzoneProps {
  file: File | null;
  existing?: Blob;
  onChange: (file: File) => void;
  error?: string;
}

export function PhotoDropzone({ file, existing, onChange, error }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const previewUrl = useObjectUrl(file ?? existing);

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const dropped = e.dataTransfer.files[0];
          if (dropped) onChange(dropped);
        }}
        className={cn(
          "flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border-2 border-dashed text-muted-foreground transition-colors hover:bg-muted",
          dragging && "bg-muted",
          error && "border-destructive",
        )}
      >
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="미리보기" className="h-full w-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-2 text-sm">
            <ImagePlus className="size-8" />
            사진을 선택하거나 끌어다 놓으세요
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onChange(picked);
          e.target.value = "";
        }}
      />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}
