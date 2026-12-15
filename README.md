# ❄️ SnowDayz

사진을 올리고 간단한 메모를 남기는 추억 보관용 앱입니다.

## 기술 스택
- Next.js 16 (App Router) / React 19 / TypeScript
- Tailwind CSS 4 + shadcn/ui
- Zustand (상태관리), React Hook Form + Zod (폼/검증)
- IndexedDB (`idb`) — 서버 없이 브라우저에 저장

## 실행 방법
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 프로덕션 빌드
npm run lint
```

## 주요 기능
- 사진 업로드(선택/드래그) + 제목, 날짜, 메모 작성
- 전체갤러리 + 갤러리1~3 메뉴 (사진은 갤러리1~3에서 올리고, 전체갤러리에서 모아 보기)
- 갤러리 목록은 반응형 2/3/4열, 촬영일 최신순
- 상세 보기, 수정, 삭제(확인 대화상자)
- 업로드한 사진은 긴 변 1600px, JPEG로 자동 압축

## 구조
```
src/
  app/                  # 페이지 (갤러리, 상세)
  components/memory/    # 추억 관련 UI
  components/ui/        # shadcn/ui
  lib/db/               # Repository (IndexedDB)
  lib/services/         # Service (검증, 이미지 처리, 에러 변환)
  lib/schemas/          # Zod 스키마, DTO
  stores/               # Zustand 스토어
  types/                # 도메인 타입
```

## 주의사항
데이터는 **사용 중인 브라우저의 IndexedDB에만** 저장됩니다. 브라우저 데이터를 삭제하거나 다른 기기/브라우저로 이동하면 보이지 않으니, 중요한 사진은 별도로 백업하세요.
