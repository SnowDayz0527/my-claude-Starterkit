export type GalleryId = "1" | "2" | "3";

export const GALLERIES: { id: GalleryId; name: string }[] = [
  { id: "1", name: "갤러리1" },
  { id: "2", name: "갤러리2" },
  { id: "3", name: "갤러리3" },
];

export function isGalleryId(value: string): value is GalleryId {
  return GALLERIES.some((g) => g.id === value);
}

export function getGalleryName(id: GalleryId): string {
  return GALLERIES.find((g) => g.id === id)?.name ?? "";
}
