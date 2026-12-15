import type { GalleryId } from "@/lib/galleries";

// 추억 한 건의 저장 모델
export interface Memory {
  id: string;
  title: string;
  note: string;
  takenAt: string; // YYYY-MM-DD
  gallery?: GalleryId; // 이전에 올린 사진은 값이 없을 수 있음
  photo: Blob;
  createdAt: number;
  updatedAt: number;
}
