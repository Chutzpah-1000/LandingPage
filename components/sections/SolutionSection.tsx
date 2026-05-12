export default function SolutionSection() {
  const steps = [
  {
    num: "01",
    title: "기존 서류 수집",
    desc: "내역서, 도면, 사진대지, 지시서, 검측서 등 이미 작성된 기성청구 자료를 폴더에 넣으면 AI가 문서 내용을 읽고 분류합니다.",
    items: ["내역서 업로드", "도면·사진대지 수집", "지시서·검측서 포함", "OCR·문서 내용 인식"],
  },
  {
    num: "02",
    title: "내역서 기준 자동 매칭",
    desc: "AI가 내역서 항목을 기준으로 관련 도면 번호, 사진대지 페이지, 수량산출 근거, 승인 문서를 자동으로 연결합니다.",
    items: ["내역 항목 분석", "도면 번호·페이지 매칭", "사진대지 페이지 연결", "수량·승인 근거 대조"],
  },
  {
    num: "03",
    title: "증빙 위치 자동 표기",
    desc: "원본 파일은 그대로 두고, 내역서 항목별로 관련 서류가 어느 파일의 몇 페이지에 있는지 표기한 검토용 결과표를 생성합니다.",
    items: ["관련 파일 위치 표시", "페이지·시트·셀 범위 표기", "누락 자료 탐지", "AI 매칭 신뢰도 표시"],
  },
];


  return (
    <section id="solution" className="py-[72px] md:py-[112px] bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-[680px] mb-12">
          <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
            현장 기록이 승인 자료가 되는<br />세 단계
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666A70] leading-[1.65]">
            데이터를 모으는 순간부터 감리 제출까지, 수작업 없이 이어집니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E4E4E0] rounded-xl p-6"
            >
              <div className="text-[13px] font-semibold text-[#0071E3] mb-4">{step.num}</div>
              <h3 className="text-[17px] md:text-[18px] font-bold text-[#111111] mb-3 leading-[1.3]">
                {step.title}
              </h3>
              <p className="text-[14px] text-[#666A70] leading-[1.55] mb-4">{step.desc}</p>
              <ul className="space-y-1.5">
                {step.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-[#111111]">
                    <span className="text-[#1D7F5F]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
