export default function ProblemSection() {
  const tasks = [
    "청구 며칠 전에 사진 수백 장 꺼내서 공종별로 직접 분류",
    "도면에 시공 완료 구간 수작업으로 표시",
    "흩어진 내역서·사진대지·수량산출서 하나하나 대조",
    "감리단 반려되면 처음부터 다시",
  ];

  return (
    <section className="py-[72px] md:py-[112px] bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2 className="text-[30px] md:text-[40px] font-bold leading-[1.15] text-[#111111] mb-5">
              매달 이런 일<br />하고 계신가요?
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#666A70] leading-[1.65]">
              기성 청구철마다 40~80시간씩 쓰는 이 작업들, 당연한 게 아닐 수 있습니다.
            </p>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task}
                className="flex items-start gap-3 bg-white border border-[#E4E4E0] rounded-lg px-5 py-4"
              >
                <span className="mt-0.5 flex-shrink-0 text-[#B54708] font-bold text-base leading-none">✗</span>
                <p className="text-[15px] text-[#111111] leading-[1.55]">{task}</p>
              </div>
            ))}

            <div className="bg-white border border-[#0071E3]/20 rounded-lg px-5 py-4 flex items-center gap-3">
              <span className="flex-shrink-0 text-[#0071E3] font-bold text-base leading-none">→</span>
              <p className="text-[14px] text-[#0071E3] font-medium leading-[1.55]">
                이 작업들을 자동화하면 기성 마감에 쓰는 시간이 3시간으로 줄 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
