import Image from "next/image";

export default function PrototypingSection() {
  return (
    <section id="prototyping" className="py-[72px] md:py-[112px] bg-white">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-[680px] mb-10">
          <span className="inline-block text-[13px] font-semibold text-[#0071E3] mb-3">
            프리토타이핑
          </span>
          <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
            실제로 어떻게 작동하는지<br />직접 확인해보세요
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666A70] leading-[1.65]">
            내역서 항목별로 관련 서류의 위치를 자동으로 연결한 결과표입니다. 수작업 없이 증빙 자료를 한눈에 파악할 수 있습니다.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-[#E4E4E0] shadow-[0_4px_32px_rgba(0,0,0,0.08)]">
          {/* Browser chrome bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#F3F3F1] border-b border-[#E4E4E0]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <div className="mx-auto w-[40%] h-6 bg-white rounded-md border border-[#E4E4E0] flex items-center justify-center">
              <span className="text-[11px] text-[#999]">app.proflow.kr</span>
            </div>
          </div>

          <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
            <Image
              src="/prototyping.png"
              alt="ProFlow 프리토타이핑 — 내역서 기준 증빙자료 위치 자동 연결 화면"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Caption row */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#666A70]">
            실제 파일럿 데이터를 기반으로 제작된 프리토타이핑 화면입니다.
          </p>
          <a
            href="#pilot-form"
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0071E3] hover:underline"
          >
            파일럿 신청하기 →
          </a>
        </div>
      </div>
    </section>
  );
}
