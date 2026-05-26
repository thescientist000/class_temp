# 농업 서비스 과제 공유 플랫폼

학생이 만든 농업 서비스를 카드 형태로 업로드하고 공유하는 Next.js + Supabase 웹 앱입니다.

## 실행

```bash
npm install
npm run dev
```

`.env.example`을 참고해 `.env.local`을 만들고 Supabase 값을 입력하세요.

## Supabase 설정

1. Supabase SQL Editor에서 `supabase/schema.sql` 실행
2. Authentication > URL Configuration에서 Site URL을 로컬/배포 주소로 설정
3. 학교 이메일 도메인은 `NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN=o.cnu.ac.kr`로 설정

공개 방문자는 전체 카드 목록과 링크 이동만 가능합니다. 로그인한 학생은 과제를 업로드할 수 있고, 본인이 만든 카드만 수정/삭제할 수 있습니다.
