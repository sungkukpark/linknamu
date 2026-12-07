# 🌳 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.local.example .env.local   # MongoDB Atlas 접속 정보 입력
npm run dev                        # http://localhost:4000
```

`MONGODB_URI`가 없어도 페이지는 동작하며, 클릭 수만 저장되지 않습니다.

## 내 정보 수정

`src/data/profile.ts`에서 이름·소개·프로필 사진·링크 목록을 수정합니다.
프로필 사진은 `public/`에 넣고 `avatar` 경로를 바꾸면 됩니다.

## 구조

- `src/components/` — ProfileHeader, LinkList, LinkCard, ThemeToggle
- `src/app/api/clicks` — `GET` 링크별 클릭 수 조회, `POST { linkId }` 클릭 1 증가
- `src/lib/` — MongoDB 연결 및 클릭 수 집계 로직 (`clicks` 컬렉션)

## 배포 (Vercel)

Vercel 프로젝트 환경 변수에 `MONGODB_URI`, `MONGODB_DB`를 등록한 뒤 배포합니다.

> 포트 3000은 Windows(Hyper-V/WSL/Docker)가 예약한 대역(2991–3090)에 걸려 `EACCES`가 나서 4000을 사용합니다.
> 예약 대역은 `netsh interface ipv4 show excludedportrange protocol=tcp`로 확인할 수 있습니다.
