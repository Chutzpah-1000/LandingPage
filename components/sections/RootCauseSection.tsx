export default function RootCauseSection() {
  return (
    <section className="py-[72px] md:py-[112px] bg-white">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-[680px] mb-12">
          <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-4">
            근본 원인은 연결의 부재입니다
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666A70] leading-[1.65]">
            현장 작업 기록이 지급 승인 단위와 자동으로 연결되지 않습니다.
            그래서 매월 사람이 서류로 사실관계를 다시 설명해야 합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Before */}
          <div className="border border-[#E4E4E0] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B54708]" />
              <span className="text-[13px] font-semibold text-[#B54708] uppercase tracking-wide">지금</span>
            </div>
            <div className="space-y-3">
              {[
                "작업 사진이 계약 내역번호와 분리되어 있다",
                "도면 위치와 당월 시공량이 하나의 데이터 구조로 남지 않는다",
                "설계 변경·실정보고·선시공 증빙이 승인 판단 흐름에 묶이지 않는다",
                "결과적으로 매월 사람이 서류로 사실관계를 다시 설명한다",
              ].map((item) => (
                <div key={item} className="flex gap-3 items-start">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#B54708]" />
                  <p className="text-[14px] md:text-[15px] text-[#111111] leading-[1.55]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* After */}
          <div className="border border-[#1D7F5F] rounded-xl p-6 bg-green-50/30">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1D7F5F]" />
              <span className="text-[13px] font-semibold text-[#1D7F5F] uppercase tracking-wide">바뀌면</span>
            </div>
            <div className="space-y-3">
              {[
                "현장 사진이 찍히는 순간 내역번호·도면 위치와 연결된다",
                "당월 수량이 계근표·GPS 정보와 함께 하나의 레코드로 쌓인다",
                "변경·실정보고가 승인 판단 흐름 안에 포함되어 저장된다",
                "기성 서류는 이 원장에서 자동 생성되는 출력물이 된다",
              ].map((item) => (
                <div key={item} className="flex gap-3 items-start">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#1D7F5F]" />
                  <p className="text-[14px] md:text-[15px] text-[#111111] leading-[1.55]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
