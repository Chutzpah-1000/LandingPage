import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "현장 기록이 곧 기성 승인 자료가 되게 만듭니다",
  description:
    "사진, 도면, 계근표, 계약 내역을 승인 가능한 시공 데이터로 연결하고, 감리 제출용 기성 서류를 자동 생성합니다. 토공 1공종 파일럿 신청.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
