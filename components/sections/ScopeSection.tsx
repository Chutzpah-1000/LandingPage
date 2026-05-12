export default function ScopeSection() {
  const scopes = [
    { label: "토공 1공종", note: "MVP 범위" },
    { label: "한 달 기성 청구 사이클", note: "범위 한정" },
    { label: "LH 양식 우선", note: "표준 양식" },
    { label: "AI 결과는 초안으로 생성", note: "자동 확정 없음" },
    { label: "공무 담당자 검수 후 확정", note: "사람이 최종 판단" },
    { label: "자동 제출 제외", note: "파일 다운로드까지" },
  ];

  return (
    <section className="py-[72px] md:py-[112px] bg-white">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
              지금 파일럿 범위는<br />이렇게 한정합니다
            </h2>
            <p className="text-[16px] md:text-[17px] text-[#666A70] leading-[1.65]">
              모든 현장, 모든 공종을 한 번에 해결하겠다고 말하지 않습니다.
              토공 한 공종으로 기성 승인 사이클 전체를 먼저 검증하고,
              담당자가 실제 현장에서 쓸 수 있는지 확인합니다.
            </p>
          </div>

          <div className="space-y-3">
            {scopes.map((scope) => (
              <div
                key={scope.label}
                className="flex items-center justify-between gap-4 py-3 px-4 bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] flex-shrink-0" />
                  <span className="text-[14px] md:text-[15px] text-[#111111] font-medium">{scope.label}</span>
                </div>
                <span className="text-[12px] text-[#666A70] flex-shrink-0">{scope.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
