import { z } from "zod";

export const ROLES = [
  "원도급 공무",
  "현장소장",
  "감리",
  "본사 PM",
  "하도급 공무",
  "대표",
  "발주처",
  "기타",
] as const;

export const SITE_TYPES = ["원도급", "감리", "하도급", "발주처", "기타"] as const;

export const PRIMARY_PAINS = [
  "사진대지",
  "수량산출",
  "계근표/영수증 대조",
  "엑셀 취합",
  "감리 반려 대응",
  "기타",
] as const;

export const APPROVAL_BOTTLENECKS = [
  "사진 증빙 부족",
  "수량 근거 불일치",
  "변경/실정보고 증빙",
  "계근표 대조",
  "감리 반려",
  "발주처 설명 자료",
  "현장 확인 반복",
  "원격 검수 어려움",
] as const;

export const PRICE_INTERESTS = [
  "월 9만 원",
  "월 19만 원",
  "현장 규모별 협의",
  "아직 모름",
] as const;

export const pilotFormSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  company: z.string().min(1, "회사명을 입력해주세요"),
  role: z.enum(ROLES, { errorMap: () => ({ message: "역할을 선택해주세요" }) }),
  contact: z.string().min(1, "연락처를 입력해주세요"),
  wants_pilot: z.boolean(),
  site_type: z.enum(SITE_TYPES).optional(),
  claim_workload: z.string().optional(),
  primary_pain: z.enum(PRIMARY_PAINS).optional(),
  approval_bottleneck: z.enum(APPROVAL_BOTTLENECKS).optional(),
  price_interest: z.enum(PRICE_INTERESTS).optional(),
});

export type PilotFormData = z.infer<typeof pilotFormSchema>;

export type PilotFormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string }
  | { status: "validation_error"; errors: Partial<Record<keyof PilotFormData, string>> };
