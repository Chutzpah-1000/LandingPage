export default function RoiSection() {
  const metrics = [
    {
      before: "3일+",
      after: "3시간",
      label: "기성 작성 시간",
      note: "목표",
    },
    {
      before: "잦은 반려",
      after: "5% 미만",
      label: "감리 반려율",
      note: "목표",
    },
    {
      before: "협의 불명확",
      after: "월 9~19만 원",
      label: "현장당 비용",
      note: "가설",
    },
  ];

  return (
    <section className="py-[72px] md:py-[112px] bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-[680px] mb-12">
          <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
            기대할 수 있는 변화
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666A70] leading-[1.65]">
            기성 작성 시간 절감만이 목적이 아닙니다.
            반려 리스크 감소와 지급 지연 완화가 함께 따라옵니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white border border-[#E4E4E0] rounded-xl p-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[13px] text-[#B54708] line-through">{m.before}</span>
                <span className="text-[13px] text-[#666A70]">→</span>
                <span className="text-[24px] md:text-[28px] font-bold text-[#111111]">{m.after}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#666A70]">{m.label}</span>
                <span className="text-[11px] text-[#666A70] border border-[#E4E4E0] px-2 py-0.5 rounded-full">{m.note}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#E4E4E0] rounded-xl p-6 md:p-8">
          <p className="text-[14px] text-[#666A70] mb-3 font-medium">파일럿이 제공하는 가치</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: "⏱", label: "작성 시간 절감", desc: "공무 담당자의 월말 야근을 줄입니다" },
              { icon: "🔄", label: "반려 리스크 감소", desc: "감리 반려와 재작성 사이클을 줄입니다" },
              { icon: "💰", label: "지급 지연 완화", desc: "증빙 보완 대기 시간을 줄여 지급을 앞당깁니다" },
            ].map((v) => (
              <div key={v.label} className="flex gap-3 items-start">
                <span className="text-xl flex-shrink-0">{v.icon}</span>
                <div>
                  <p className="text-[14px] font-semibold text-[#111111] mb-0.5">{v.label}</p>
                  <p className="text-[13px] text-[#666A70] leading-[1.5]">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
