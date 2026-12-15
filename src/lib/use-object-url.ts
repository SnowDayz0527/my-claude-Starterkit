"use client";

import { useEffect, useState } from "react";

// Blob을 화면 표시용 URL로 변환하고, 해제 시 revoke
export function useObjectUrl(blob: Blob | File | null | undefined) {
  const [entry, setEntry] = useState<{ blob: Blob; url: string } | null>(null);

  useEffect(() => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    // 이펙트 본문에서 동기 setState를 피하기 위해 마이크로태스크로 지연
    queueMicrotask(() => setEntry({ blob, url }));
    return () => URL.revokeObjectURL(url);
  }, [blob]);

  // 현재 blob에 해당하는 URL일 때만 반환 (이전 blob의 URL 노출 방지)
  return blob && entry?.blob === blob ? entry.url : null;
}
