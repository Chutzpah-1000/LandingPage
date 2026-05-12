import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import RootCauseSection from "@/components/sections/RootCauseSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ScopeSection from "@/components/sections/ScopeSection";
import RoiSection from "@/components/sections/RoiSection";
import PilotFormSection from "@/components/sections/PilotFormSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <RootCauseSection />
      <SolutionSection />
      <ScopeSection />
      <RoiSection />

      {/* Mid-page CTA */}
      <div className="py-12 bg-[#F7F7F5] border-y border-[#E4E4E0]">
        <div className="mx-auto max-w-[1120px] px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <p className="text-[18px] md:text-[20px] font-bold text-[#111111]">
              먼저 경험해보고 싶으신가요?
            </p>
            <p className="text-[14px] text-[#666A70] mt-1">
              현재 함께 검증해주실 현장 공무 담당자를 모집 중입니다. 부담 없이 남겨주세요.
            </p>
          </div>
          <a
            href="#pilot-form"
            className="flex-shrink-0 inline-flex items-center justify-center min-h-[48px] px-7 bg-[#0071E3] hover:bg-[#005BB8] text-white text-base font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap"
          >
            먼저 써보고 싶어요
          </a>
        </div>
      </div>

      <PilotFormSection />

      <footer className="py-8 border-t border-[#E4E4E0] bg-white">
        <div className="mx-auto max-w-[1120px] px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13px] text-[#666A70]">
            건설 현장 기성 청구 자동화 SaaS · 수요 검증 파일럿
          </p>
          <p className="text-[13px] text-[#666A70]">
            승인 가능 시공 데이터 기반
          </p>
        </div>
      </footer>
    </main>
  );
}
