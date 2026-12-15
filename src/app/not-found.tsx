import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-muted-foreground">
      <p className="text-lg">페이지를 찾을 수 없어요.</p>
      <Link href="/" className="underline">
        전체갤러리로 돌아가기
      </Link>
    </div>
  );
}
