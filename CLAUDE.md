# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
SnowDayz: 사진과 메모를 올려 추억을 간직하는 앱. 서버/DB 없이 **브라우저 IndexedDB**에만 저장한다. 화면 문구는 모두 한국어로 쓴다.

## 명령어
```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # eslint
npx tsc --noEmit # 타입 검사
npx next typegen # PageProps/LayoutProps 라우트 타입 재생성 (라우트 추가 후)
```
- 테스트 러너는 설정되어 있지 않다.
- 개발 서버가 떠 있는 동안 `npm run build`를 돌리면 `.next`가 겹쳐 일시적으로 500이 난다. 빌드 검증은 서버를 끄고 하거나 서버 로그만 확인한다.
- `AGENTS.md`(Next 자동 생성)는 이 Next.js 버전이 기존 지식과 다르니 코드 작성 전에 `node_modules/next/dist/docs/`를 참고하라고 안내한다.

## 아키텍처
레이어 순서: **Repository → Service → Zustand Store → UI**. UI는 Repository를 직접 호출하지 않는다.

- `src/lib/db/memory-repository.ts`: `idb`로 DB `memory-box`, 스토어 `memories`를 다룬다. 사진은 `Blob` 그대로 저장한다. 목록 정렬(촬영일 내림차순)도 여기서 한다.
- `src/lib/services/memory-service.ts`: 파일 검증, 이미지 리사이즈(`lib/image.ts`, 긴 변 1600px JPEG), 모든 오류를 `MemoryServiceError`로 변환한다.
- `src/stores/memory-store.ts`: 변경 후 목록을 다시 불러온다. 오류는 삼키지 않고 던지며, 호출한 UI가 `sonner` 토스트로 처리한다.
- `src/lib/schemas/memory.ts`: Zod 폼 스키마와 `CreateMemoryDto`/`UpdateMemoryDto`. 사진 `File`은 폼 밖에서 별도 state로 관리한다.
- 갤러리는 `src/lib/galleries.ts`(`GalleryId` = `"1" | "2" | "3"`)가 기준이다. 사진은 갤러리1~3에서만 올리고, 전체갤러리(`/`)는 보기 전용으로 전부 모아 보여 준다. `Memory.gallery`는 선택 값이다. 갤러리 구분 도입 전에 올린 사진은 값이 없어 전체갤러리에만 보이며, 수정 폼에서 지정해야 갤러리로 옮겨진다.
- 라우트: `/`(전체), `/gallery/[id]`, `/memories/[id]`(상세).

## Next.js 16 주의점
- `next.config.ts`에서 `cacheComponents`가 켜져 있다. 동적 라우트의 `await params`와 `usePathname()`은 **`<Suspense>` 안에서** 써야 한다. 밖에서 쓰면 빌드의 프리렌더링이 실패한다. 기존 `gallery/[id]/page.tsx`, `memories/[id]/page.tsx`, `app/layout.tsx`의 `GalleryNav` 래핑이 그 패턴이다.
- `PageProps<"/route">`, `LayoutProps<"/">`는 전역 타입이다. 라우트를 추가하면 `npx next typegen` 후에 타입 검사가 통과한다.
- IndexedDB와 `URL.createObjectURL`은 클라이언트 전용이다. 사진을 쓰는 컴포넌트는 `"use client"`를 달고, Blob 표시는 `src/lib/use-object-url.ts`로 한다. 이 훅은 `react-hooks/set-state-in-effect` 린트 규칙 때문에 `queueMicrotask`로 상태를 갱신한다.
- shadcn/ui는 `@base-ui/react` 기반이다. 이 버전 레지스트리에는 `form` 컴포넌트가 없어 폼은 React Hook Form에 `Label`/`Input`을 직접 조합한다. `src/components/ui/`는 생성물이지만 한글화를 위해 `dialog.tsx`의 `Close` 문구를 직접 고쳤다.

## 규칙 (전역 CLAUDE.md 요약)
- 응답, 주석, 커밋 메시지, 문서는 한국어. 변수명/함수명은 영어.
- 들여쓰기 2칸, TypeScript, `any` 금지, Tailwind CSS 사용.
