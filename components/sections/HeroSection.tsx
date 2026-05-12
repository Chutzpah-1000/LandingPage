export default function HeroSection() {
  return (
    <section className="bg-white pt-20 pb-12 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["토공 1공종", "LH 양식 우선", "사람 검수 후 확정"].map((badge) => (
            <span
              key={badge}
              className="inline-block px-3 py-1 text-xs font-medium text-[#666A70] bg-[#F7F7F5] border border-[#E4E4E0] rounded-full"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Text */}
          <div>
            <h1 className="text-[36px] md:text-[56px] font-bold leading-[1.1] text-[#111111] mb-5">
              기성 서류, 아직도<br />마감 전날 밤새워<br />만드세요?
            </h1>
            <p className="text-[17px] md:text-[20px] text-[#666A70] leading-[1.6] mb-6 max-w-[520px]">
              파편화된 현장 자료를 자동으로 연결해 기성 서류를 만들어주는 서비스를 준비 중입니다.
              먼저 경험해보실 분을 찾고 있어요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <a
                href="#pilot-form"
                className="inline-flex items-center justify-center min-h-[48px] px-7 bg-[#0071E3] hover:bg-[#005BB8] text-white text-base font-semibold rounded-lg transition-colors duration-150 text-center"
              >
                먼저 써보고 싶어요
              </a>
              <a
                href="#solution"
                className="inline-flex items-center justify-center min-h-[48px] px-7 border border-[#E4E4E0] text-[#111111] text-base font-medium rounded-lg hover:border-[#111111] transition-colors duration-150 text-center"
              >
                어떻게 작동하나요?
              </a>
            </div>
            <p className="text-[13px] text-[#666A70]">
              현재 함께 검증해주실 현장 공무 담당자를 모집 중입니다. 부담 없이 남겨주세요.
            </p>
          </div>

          {/* Product Mockup */}
          <div className="rounded-2xl border border-[#E4E4E0] bg-[#F7F7F5] overflow-hidden shadow-sm">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#E4E4E0] bg-white">
              <span className="w-3 h-3 rounded-full bg-[#E4E4E0]" />
              <span className="w-3 h-3 rounded-full bg-[#E4E4E0]" />
              <span className="w-3 h-3 rounded-full bg-[#E4E4E0]" />
              <span className="ml-3 text-xs text-[#666A70] font-medium">기성 승인 데이터 원장 · 2024년 11월</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#E4E4E0] bg-white">
                    <th className="text-left px-4 py-2.5 text-[#666A70] font-medium whitespace-nowrap">내역번호</th>
                    <th className="text-left px-4 py-2.5 text-[#666A70] font-medium whitespace-nowrap">공종</th>
                    <th className="text-right px-4 py-2.5 text-[#666A70] font-medium whitespace-nowrap">당월수량</th>
                    <th className="text-center px-4 py-2.5 text-[#666A70] font-medium whitespace-nowrap">사진증빙</th>
                    <th className="text-center px-4 py-2.5 text-[#666A70] font-medium whitespace-nowrap">감리검수</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: "E-01-001", type: "토공/절토", qty: "1,240 ㎥", photo: true, status: "승인완료", statusColor: "text-[#1D7F5F] bg-green-50" },
                    { no: "E-01-002", type: "토공/성토", qty: "980 ㎥", photo: true, status: "승인완료", statusColor: "text-[#1D7F5F] bg-green-50" },
                    { no: "E-01-003", type: "토공/운반", qty: "2,100 ㎥", photo: true, status: "검수중", statusColor: "text-[#B54708] bg-orange-50" },
                    { no: "E-02-001", type: "토공/다짐", qty: "640 ㎡", photo: false, status: "증빙부족", statusColor: "text-[#B54708] bg-orange-50" },
                  ].map((row) => (
                    <tr key={row.no} className="border-b border-[#E4E4E0] bg-white hover:bg-[#F7F7F5]">
                      <td className="px-4 py-2.5 font-mono text-[#111111] whitespace-nowrap">{row.no}</td>
                      <td className="px-4 py-2.5 text-[#111111] whitespace-nowrap">{row.type}</td>
                      <td className="px-4 py-2.5 text-right text-[#111111] whitespace-nowrap">{row.qty}</td>
                      <td className="px-4 py-2.5 text-center">
                        {row.photo ? (
                          <span className="text-[#1D7F5F]">✓</span>
                        ) : (
                          <span className="text-[#B54708]">–</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2.5 flex items-center justify-between bg-white border-t border-[#E4E4E0]">
              <span className="text-[10px] text-[#666A70]">AI 초안 생성 완료 · 공무 담당자 검수 대기</span>
              <span className="text-[10px] font-medium text-[#0071E3]">4건 중 2건 확정</span>
            </div>
          </div>
        </div>

        {/* Trust element */}
        <div className="mt-10 pt-6 border-t border-[#E4E4E0]">
          <p className="text-[12px] text-[#666A70] text-center md:text-left">
            건설 현장 공무 담당자 인터뷰 기반 &nbsp;·&nbsp; DL건설 현장 직접 방문 &nbsp;·&nbsp; LH 실무매뉴얼 분석
          </p>
        </div>
      </div>
    </section>
  );
}
