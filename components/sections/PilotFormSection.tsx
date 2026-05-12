"use client";

import { useState } from "react";
import { submitLead } from "@/app/actions/submit-lead";
import {
  ROLES,
  SITE_TYPES,
  PRIMARY_PAINS,
  APPROVAL_BOTTLENECKS,
  PRICE_INTERESTS,
  type PilotFormData,
  type PilotFormState,
} from "@/lib/schemas/pilot-form";

type FormValues = {
  name: string;
  company: string;
  role: string;
  contact: string;
  wants_pilot: boolean;
  site_type: string;
  claim_workload: string;
  primary_pain: string;
  approval_bottleneck: string;
  price_interest: string;
};

const initialValues: FormValues = {
  name: "",
  company: "",
  role: "",
  contact: "",
  wants_pilot: true,
  site_type: "",
  claim_workload: "",
  primary_pain: "",
  approval_bottleneck: "",
  price_interest: "",
};

export default function PilotFormSection() {
  const [state, setState] = useState<PilotFormState>({ status: "idle" });
  const [values, setValues] = useState<FormValues>(initialValues);

  const fieldErrors =
    state.status === "validation_error" ? state.errors : undefined;

  function set<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state.status === "submitting") return;

    setState({ status: "submitting" });

    const payload: Partial<PilotFormData> = {
      name: values.name,
      company: values.company,
      role: values.role as PilotFormData["role"],
      contact: values.contact,
      wants_pilot: values.wants_pilot,
      ...(values.site_type && { site_type: values.site_type as PilotFormData["site_type"] }),
      ...(values.claim_workload && { claim_workload: values.claim_workload }),
      ...(values.primary_pain && { primary_pain: values.primary_pain as PilotFormData["primary_pain"] }),
      ...(values.approval_bottleneck && { approval_bottleneck: values.approval_bottleneck as PilotFormData["approval_bottleneck"] }),
      ...(values.price_interest && { price_interest: values.price_interest as PilotFormData["price_interest"] }),
    };

    const result = await submitLead(payload);

    if (result.success) {
      setState({ status: "success" });
    } else if ("fieldErrors" in result && result.fieldErrors) {
      setState({ status: "validation_error", errors: result.fieldErrors });
    } else {
      setState({ status: "error", message: result.error });
    }
  }

  if (state.status === "success") {
    return (
      <section id="pilot-form" className="py-[72px] md:py-[112px] bg-white">
        <div className="mx-auto max-w-[560px] px-5 md:px-8 text-center">
          <div className="text-4xl mb-5">✅</div>
          <h2 className="text-[24px] md:text-[30px] font-bold text-[#111111] mb-3">
            파일럿 신청이 접수되었습니다
          </h2>
          <p className="text-[16px] text-[#666A70] leading-[1.65] mb-6">
            3영업일 내에 담당자가 연락을 드립니다.<br />
            다음 단계는 현장 상황 확인 후 파일럿 일정을 잡는 것입니다.
          </p>
          <p className="text-[14px] text-[#666A70]">
            문의사항이 있으시면 신청 시 입력하신 연락처로 연락 주세요.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="pilot-form" className="py-[72px] md:py-[112px] bg-white">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {/* Left: context */}
          <div>
            <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
              우리 현장으로<br />파일럿 신청하기
            </h2>
            <div className="space-y-3">
              {[
                "토공 현장이라면 바로 시작 가능합니다",
                "AI 초안을 공무 담당자가 검수 후 확정합니다",
                "LH 양식 기준으로 먼저 진행합니다",
                "파일럿 기간 동안 비용 부담 없이 진행합니다",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[14px] text-[#111111]">
                  <span className="text-[#1D7F5F] flex-shrink-0 mt-0.5">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div>
            {state.status === "error" && (
              <div className="mb-5 p-4 bg-orange-50 border border-orange-200 rounded-lg text-[14px] text-[#B54708]">
                {state.message}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  이름 <span className="text-[#B54708]">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="홍길동"
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] placeholder:text-[#666A70] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
                {fieldErrors?.name && (
                  <p className="mt-1 text-[13px] text-[#B54708]">{fieldErrors.name}</p>
                )}
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  회사명 <span className="text-[#B54708]">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  value={values.company}
                  onChange={(e) => set("company", e.target.value)}
                  placeholder="(주)건설회사"
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] placeholder:text-[#666A70] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
                {fieldErrors?.company && (
                  <p className="mt-1 text-[13px] text-[#B54708]">{fieldErrors.company}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label htmlFor="role" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  역할 <span className="text-[#B54708]">*</span>
                </label>
                <select
                  id="role"
                  value={values.role}
                  onChange={(e) => set("role", e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] focus:outline-none focus:border-[#0071E3] transition-colors bg-white appearance-none"
                >
                  <option value="">선택해주세요</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
                {fieldErrors?.role && (
                  <p className="mt-1 text-[13px] text-[#B54708]">{fieldErrors.role}</p>
                )}
              </div>

              {/* Contact */}
              <div>
                <label htmlFor="contact" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  연락처 <span className="text-[#B54708]">*</span>
                </label>
                <input
                  id="contact"
                  type="text"
                  value={values.contact}
                  onChange={(e) => set("contact", e.target.value)}
                  placeholder="이메일 또는 전화번호"
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] placeholder:text-[#666A70] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
                {fieldErrors?.contact && (
                  <p className="mt-1 text-[13px] text-[#B54708]">{fieldErrors.contact}</p>
                )}
              </div>

              {/* Wants pilot */}
              <div className="p-4 bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg">
                <p className="text-[14px] font-medium text-[#111111] mb-2">
                  파일럿 참여 의향 <span className="text-[#B54708]">*</span>
                </p>
                <p className="text-[13px] text-[#666A70] mb-3 leading-[1.5]">
                  아직 모든 기능이 완성되지 않았습니다. 실제 현장에서 우리 제품을 같이 검증해보실 의향이 있으신가요?
                </p>
                <div className="flex gap-4">
                  {[
                    { value: true, label: "네, 파일럿에 참여하고 싶습니다" },
                    { value: false, label: "아직 관심만 있습니다" },
                  ].map((opt) => (
                    <label key={String(opt.value)} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="wants_pilot"
                        checked={values.wants_pilot === opt.value}
                        onChange={() => set("wants_pilot", opt.value)}
                        className="w-4 h-4 accent-[#0071E3]"
                      />
                      <span className="text-[14px] text-[#111111]">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Optional divider */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E4E4E0]" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-[12px] text-[#666A70]">선택 항목 (검증 데이터 수집용)</span>
                </div>
              </div>

              {/* Primary pain */}
              <div>
                <label htmlFor="primary_pain" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  가장 오래 걸리는 작업
                </label>
                <select
                  id="primary_pain"
                  value={values.primary_pain}
                  onChange={(e) => set("primary_pain", e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] focus:outline-none focus:border-[#0071E3] transition-colors bg-white appearance-none"
                >
                  <option value="">선택 안 함</option>
                  {PRIMARY_PAINS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Approval bottleneck */}
              <div>
                <label htmlFor="approval_bottleneck" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  기성 승인에서 가장 자주 막히는 지점
                </label>
                <select
                  id="approval_bottleneck"
                  value={values.approval_bottleneck}
                  onChange={(e) => set("approval_bottleneck", e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] focus:outline-none focus:border-[#0071E3] transition-colors bg-white appearance-none"
                >
                  <option value="">선택 안 함</option>
                  {APPROVAL_BOTTLENECKS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Price interest */}
              <div>
                <label htmlFor="price_interest" className="block text-[14px] font-medium text-[#111111] mb-1.5">
                  관심 가격대
                </label>
                <select
                  id="price_interest"
                  value={values.price_interest}
                  onChange={(e) => set("price_interest", e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#E4E4E0] rounded-lg text-[15px] text-[#111111] focus:outline-none focus:border-[#0071E3] transition-colors bg-white appearance-none"
                >
                  <option value="">선택 안 함</option>
                  {PRICE_INTERESTS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={state.status === "submitting"}
                className="w-full min-h-[52px] bg-[#0071E3] hover:bg-[#005BB8] disabled:bg-[#E4E4E0] disabled:text-[#666A70] text-white text-[16px] font-semibold rounded-lg transition-colors duration-150 flex items-center justify-center gap-2"
              >
                {state.status === "submitting" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    제출 중...
                  </>
                ) : (
                  "파일럿 신청하기"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
