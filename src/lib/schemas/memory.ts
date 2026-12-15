import { z } from "zod";

export const memoryFormSchema = z.object({
  title: z.string().trim().min(1, "제목을 입력해 주세요").max(50, "제목은 50자 이하로 입력해 주세요"),
  note: z.string().trim().max(1000, "메모는 1000자 이하로 입력해 주세요"),
  takenAt: z.string().min(1, "날짜를 선택해 주세요"),
  gallery: z.enum(["1", "2", "3"], { message: "갤러리를 선택해 주세요" }),
});

export type MemoryFormValues = z.infer<typeof memoryFormSchema>;

// 생성/수정 DTO (사진은 폼 외부에서 별도 관리)
export interface CreateMemoryDto extends MemoryFormValues {
  photo: File;
}

export interface UpdateMemoryDto extends MemoryFormValues {
  photo?: File;
}
