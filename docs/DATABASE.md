# DATABASE.md

> 기준 문서: `docs/landing_page_demand_validation_plan.md` §6  
> 작성일: 2026-05-12

---

## 테이블: `public.landing_leads`

파일럿 신청 리드를 저장하는 단일 테이블.

### DDL

```sql
create table if not exists public.landing_leads (
  id                  uuid        primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),

  -- 필수 필드
  name                text        not null,
  company             text        not null,
  role                text        not null,
  contact             text        not null,
  wants_pilot         boolean     not null,

  -- 선택 필드
  site_type           text,
  claim_workload      text,
  primary_pain        text,
  approval_bottleneck text,
  price_interest      text,

  -- 유입 추적
  source              text
);
```

### 컬럼 정의

| 컬럼                  | 타입        | 필수 | 설명                                                                              |
| --------------------- | ----------- | :--: | --------------------------------------------------------------------------------- |
| `id`                  | uuid        |  ✓   | 기본 키, 자동 생성                                                                |
| `created_at`          | timestamptz |  ✓   | 제출 시각, 자동 입력                                                              |
| `name`                | text        |  ✓   | 신청자 이름                                                                       |
| `company`             | text        |  ✓   | 회사명                                                                            |
| `role`                | text        |  ✓   | `원도급 공무` / `현장소장` / `감리` / `본사 PM` / `하도급 공무` / `대표` / `발주처` / `기타` |
| `contact`             | text        |  ✓   | 전화번호 또는 이메일                                                              |
| `wants_pilot`         | boolean     |  ✓   | 파일럿 희망 여부 (수요 검증 핵심 신호)                                            |
| `site_type`           | text        |      | `원도급` / `감리` / `하도급` / `발주처` / `기타`                                  |
| `claim_workload`      | text        |      | 현재 월 기성 청구 작성 소요 시간                                                  |
| `primary_pain`        | text        |      | 가장 오래 걸리는 작업 (`사진대지` / `수량산출` / `계근표/영수증 대조` / `엑셀 취합` / `감리 반려 대응` / `기타`) |
| `approval_bottleneck` | text        |      | 기성 승인에서 가장 자주 막히는 지점 (아래 허용값 참조)                            |
| `price_interest`      | text        |      | `월 9만 원` / `월 19만 원` / `현장 규모별 협의` / `아직 모름`                    |
| `source`              | text        |      | 유입 출처 (UTM, 직접 접근 등)                                                     |

#### `approval_bottleneck` 허용값

- `사진 증빙 부족`
- `수량 근거 불일치`
- `변경/실정보고 증빙`
- `계근표 대조`
- `감리 반려`
- `발주처 설명 자료`
- `현장 확인 반복`
- `원격 검수 어려움`

---

## RLS 정책

```sql
alter table public.landing_leads enable row level security;

-- 익명 사용자 insert 허용 (파일럿 신청 제출)
create policy "Allow public insert"
  on public.landing_leads
  for insert
  to anon
  with check (true);

-- 익명 사용자 select 차단
create policy "Block public select"
  on public.landing_leads
  for select
  to anon
  using (false);

-- 익명 사용자 update 차단
create policy "Block public update"
  on public.landing_leads
  for update
  to anon
  using (false);

-- 익명 사용자 delete 차단
create policy "Block public delete"
  on public.landing_leads
  for delete
  to anon
  using (false);
```

service role(서버 액션)은 RLS를 우회하므로 별도 정책 불필요.  
관리자 조회는 Supabase Dashboard 또는 service role 전용 쿼리로만 수행한다.

---

## 마이그레이션 파일 위치

```
supabase/
  create_landing_leads.sql   ← 이 정의를 실행하는 SQL 파일
```

실행:

```bash
npx supabase db push
# 또는 Supabase Dashboard SQL Editor에서 직접 실행
```

---

## TypeScript 타입 (서버 액션용)

```typescript
export type LandingLeadInsert = {
  name: string;
  company: string;
  role: string;
  contact: string;
  wants_pilot: boolean;
  site_type?: string;
  claim_workload?: string;
  primary_pain?: string;
  approval_bottleneck?: string;
  price_interest?: string;
  source?: string;
};
```

`id`와 `created_at`은 DB 자동 생성이므로 insert payload에 포함하지 않는다.

---

## 수요 검증 쿼리 예시

```sql
-- 파일럿 희망 리드 수
select count(*) from landing_leads where wants_pilot = true;

-- 역할별 분포
select role, count(*) from landing_leads group by role order by count desc;

-- 승인 병목 분포
select approval_bottleneck, count(*)
from landing_leads
where approval_bottleneck is not null
group by approval_bottleneck
order by count desc;

-- 가격 관심 분포
select price_interest, count(*)
from landing_leads
where price_interest is not null
group by price_interest
order by count desc;

-- 원도급 vs 감리 비율
select site_type, count(*)
from landing_leads
group by site_type
order by count desc;
```
