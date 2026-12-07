# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요

Linktree처럼 내 모든 링크를 한 페이지에 모아두고
하나의 URL로 공유할 수 있는 서비스입니다.

## 기술 스택

- Next.js 14 (App Router)
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)

## 주요 기능

- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 다크모드 토글
- 링크 클릭 수 집계

## 코드 규칙

- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수는 .env.local에 저장 (절대 커밋하지 않음)
- 모바일 우선 반응형 디자인

## 명령어

- `npm run dev`: 개발 서버 (http://localhost:3000)
- `npm run build`: 프로덕션 빌드
- `npm run lint`: ESLint 검사

## 구조

- 프로필·링크 데이터: `src/data/profile.ts`
- 클릭 수 API: `src/app/api/clicks/route.ts` (GET 조회, POST `{ id }` 기록)
- MongoDB 연결: `src/lib/mongodb.ts` (`MONGODB_URI`가 없으면 클릭 집계 없이 동작)
- 다크모드: Tailwind `darkMode: "class"`, 선택값은 localStorage `theme`에 저장
