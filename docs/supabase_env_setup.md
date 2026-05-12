# Supabase 환경변수 설정 가이드

랜딩페이지 앱의 Supabase 환경변수는 `LandingPage/.env`에 둔다. 이 파일은
로컬 비밀값이므로 `LandingPage/.gitignore`에서 커밋되지 않게 제외한다.

## 1. Supabase에서 값 찾기

Supabase Dashboard에서 해당 프로젝트를 연 뒤:

1. `Project Settings`로 이동한다.
2. `API` 메뉴를 연다.
3. `Project URL` 값을 `NEXT_PUBLIC_SUPABASE_URL`에 넣는다.
4. `anon public` 값을 `NEXT_PUBLIC_SUPABASE_ANON_KEY`에 넣는다.
5. URL의 `https://...supabase.co`에서 `...` 부분을 `SUPABASE_PROJECT_ID`에 넣는다.

예시:

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_PROJECT_ID=abcdefghijklmnop
SUPABASE_ACCESS_TOKEN=
```

## 2. service role key 사용 기준

`SUPABASE_SERVICE_ROLE_KEY`는 서버 전용 비밀키다.

- 브라우저 코드에서 절대 사용하지 않는다.
- `NEXT_PUBLIC_` 접두사를 붙이지 않는다.
- 랜딩페이지의 일반 리드 저장은 RLS 정책으로 `public insert`만 허용하면
  `anon public` key로 충분하다.
- 관리자 조회, 서버 배치 작업, RLS 우회가 필요한 경우에만 서버 액션 또는
  Route Handler 안에서 사용한다.

초기 수요 검증 랜딩페이지는 보통 다음 3개만 있으면 된다.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_PROJECT_ID=
```

## 3. 배포 시 설정

Vercel에 배포할 경우 `LandingPage/.env` 파일을 업로드하지 말고, Vercel
프로젝트의 `Settings > Environment Variables`에 같은 이름으로 등록한다.

필수 배포 변수:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_PROJECT_ID`

선택 배포 변수:

- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_ACCESS_TOKEN`

`SUPABASE_ACCESS_TOKEN`은 Supabase Management API 또는 Supabase CLI로 SQL을
실행할 때만 사용한다. 랜딩페이지 런타임에는 필요하지 않고, 브라우저 코드에
절대 노출하지 않는다.

## 4. 구현 시 주의

클라이언트 컴포넌트에서 읽을 수 있는 값은 `NEXT_PUBLIC_`으로 시작하는 변수뿐이다.
따라서 Supabase 브라우저 클라이언트는 다음 값만 사용해야 한다.

```ts
process.env.NEXT_PUBLIC_SUPABASE_URL
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
```

서버 전용 키가 필요한 코드는 반드시 서버 액션, Route Handler, 또는 서버 컴포넌트에
두고 클라이언트로 전달하지 않는다.
