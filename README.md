# 척척삼행 (Vercel 배포용)

## 폴더 구조 (중요)
프로젝트 루트에 아래처럼 있어야 `/api/samhaeng`가 생깁니다.

- index.html
- api/samhaeng.js

## 배포 방법 (Vercel)
1) 이 폴더를 GitHub에 그대로 업로드
2) Vercel에서 Import
3) Vercel Project → Settings → Environment Variables
   - `ANTHROPIC_API_KEY` 추가
4) Deploy

## 정상 동작 확인
배포 후 아래 URL에 접속했을 때
- `https://YOUR_DOMAIN.vercel.app/api/samhaeng`
GET으로 접속하면 405(Method Not Allowed)가 뜨는 게 정상입니다(POST만 받음).

## 404가 뜨면
- api 폴더가 루트에 있는지 확인
- 파일명이 `samhaeng.js`인지 확인
- Vercel Settings의 Root Directory가 비어있는지(=루트) 확인
